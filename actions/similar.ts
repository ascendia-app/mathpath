"use server";

import { headers } from "next/headers";

import { SIMILAR_SYSTEM_PROMPT } from "@/lib/openai/prompts";
import { parseStructuredOutput } from "@/lib/openai/structured";
import { checkRateLimit, rateLimitMessage } from "@/lib/rate-limit";
import { SimilarQuestionsSchema, type ActionResult, type SimilarQuestions } from "@/lib/types/ai";
import { z } from "zod";

const inputSchema = z.object({
  question: z.string().trim().min(20, "Paste a full original question first."),
});

async function getIdentifier() {
  const headerStore = await headers();
  return headerStore.get("x-forwarded-for")?.split(",")[0]?.trim() || "anonymous";
}

export async function generateSimilarQuestionsAction(question: string): Promise<ActionResult<SimilarQuestions>> {
  const parsedInput = inputSchema.safeParse({ question });

  if (!parsedInput.success) {
    return { ok: false, error: parsedInput.error.issues[0]?.message ?? "Invalid question." };
  }

  const limit = await checkRateLimit("similar", await getIdentifier());
  if (!limit.success) {
    return { ok: false, error: rateLimitMessage("similar"), status: 429 };
  }

  try {
    const questions = await parseStructuredOutput({
      schema: SimilarQuestionsSchema,
      schemaName: "p3_similar_questions",
      messages: [
        { role: "system", content: SIMILAR_SYSTEM_PROMPT },
        { role: "user", content: parsedInput.data.question },
      ],
    });

    return { ok: true, data: questions };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Generation failed.";
    return {
      ok: false,
      error: message.includes("API key")
        ? "OpenAI is not configured. Add OPENAI_API_KEY to generate similar questions."
        : "Similar question generation failed. Please try again.",
    };
  }
}

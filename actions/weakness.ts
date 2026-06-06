"use server";

import { headers } from "next/headers";
import { z } from "zod";

import { WEAKNESS_SYSTEM_PROMPT } from "@/lib/openai/prompts";
import { parseStructuredOutput } from "@/lib/openai/structured";
import { checkRateLimit, rateLimitMessage } from "@/lib/rate-limit";
import { WeaknessAnalysisSchema, type ActionResult, type WeaknessAnalysis } from "@/lib/types/ai";

const inputSchema = z.object({
  question: z.string().trim().min(20, "Paste the original question."),
  solution: z.string().trim().min(20, "Paste the student's solution attempt."),
});

async function getIdentifier() {
  const headerStore = await headers();
  return headerStore.get("x-forwarded-for")?.split(",")[0]?.trim() || "anonymous";
}

export async function analyzeWeaknessAction(question: string, solution: string): Promise<ActionResult<WeaknessAnalysis>> {
  const parsedInput = inputSchema.safeParse({ question, solution });

  if (!parsedInput.success) {
    return { ok: false, error: parsedInput.error.issues[0]?.message ?? "Invalid input." };
  }

  const limit = await checkRateLimit("weakness", await getIdentifier());
  if (!limit.success) {
    return { ok: false, error: rateLimitMessage("weakness"), status: 429 };
  }

  try {
    const analysis = await parseStructuredOutput({
      schema: WeaknessAnalysisSchema,
      schemaName: "p3_weakness_analysis",
      messages: [
        { role: "system", content: WEAKNESS_SYSTEM_PROMPT },
        {
          role: "user",
          content: `Question:\n${parsedInput.data.question}\n\nStudent solution:\n${parsedInput.data.solution}`,
        },
      ],
    });

    return { ok: true, data: analysis };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Weakness analysis failed.";
    return {
      ok: false,
      error: message.includes("API key")
        ? "OpenAI is not configured. Add OPENAI_API_KEY to enable weakness analysis."
        : "Weakness analysis failed. Please try again with a complete question and attempt.",
    };
  }
}

"use server";

import { headers } from "next/headers";

import { DIAGNOSIS_SYSTEM_PROMPT } from "@/lib/openai/prompts";
import { parseStructuredOutput } from "@/lib/openai/structured";
import { checkRateLimit, rateLimitMessage } from "@/lib/rate-limit";
import { DiagnosisSchema, type ActionResult, type Diagnosis } from "@/lib/types/ai";
import { prisma } from "@/lib/prisma/client";

const inputSchema = DiagnosisSchema.pick({}).extend({
  question: DiagnosisSchema.shape.primaryTopic.min(20, "Paste a full P3 question before diagnosis."),
});

async function getIdentifier() {
  const headerStore = await headers();
  return headerStore.get("x-forwarded-for")?.split(",")[0]?.trim() || "anonymous";
}

export async function diagnoseQuestionAction(question: string): Promise<ActionResult<Diagnosis>> {
  const parsedInput = inputSchema.safeParse({ question });

  if (!parsedInput.success) {
    return { ok: false, error: parsedInput.error.issues[0]?.message ?? "Invalid question." };
  }

  const limit = await checkRateLimit("diagnosis", await getIdentifier());
  if (!limit.success) {
    return { ok: false, error: rateLimitMessage("diagnosis"), status: 429 };
  }

  try {
    const diagnosis = await parseStructuredOutput({
      schema: DiagnosisSchema,
      schemaName: "p3_question_diagnosis",
      messages: [
        { role: "system", content: DIAGNOSIS_SYSTEM_PROMPT },
        { role: "user", content: parsedInput.data.question },
      ],
    });

    await prisma.diagnosisHistory
      .create({
        data: {
          questionText: parsedInput.data.question,
          primaryTopic: diagnosis.primaryTopic,
          payload: diagnosis,
        },
      })
      .catch(() => undefined);

    return { ok: true, data: diagnosis };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Diagnosis failed.";
    return {
      ok: false,
      error: message.includes("API key")
        ? "OpenAI is not configured. Add OPENAI_API_KEY to enable diagnosis."
        : "Diagnosis failed. Please try again with a complete Cambridge 9709 P3 question.",
    };
  }
}

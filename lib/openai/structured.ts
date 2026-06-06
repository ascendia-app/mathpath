import "server-only";

import { zodResponseFormat } from "openai/helpers/zod";
import type { z } from "zod";

import { getOpenAIClient, openAIModel } from "@/lib/openai/client";

type Message = {
  role: "system" | "user";
  content: string;
};

export async function parseStructuredOutput<T extends z.ZodTypeAny>({
  schema,
  schemaName,
  messages,
  timeoutMs = 30000,
}: {
  schema: T;
  schemaName: string;
  messages: Message[];
  timeoutMs?: number;
}): Promise<z.infer<T>> {
  const client = getOpenAIClient();
  const completion = await Promise.race([
    client.chat.completions.parse({
      model: openAIModel,
      messages,
      response_format: zodResponseFormat(schema, schemaName),
    }),
    new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error("OpenAI request timed out.")), timeoutMs),
    ),
  ]);

  const parsed = completion.choices[0]?.message.parsed;

  if (!parsed) {
    throw new Error("OpenAI returned an invalid structured response.");
  }

  return schema.parse(parsed);
}

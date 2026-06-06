import "server-only";

import OpenAI from "openai";

export function getOpenAIClient() {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    throw new Error("OpenAI API key is not configured.");
  }

  return new OpenAI({ apiKey });
}

export const openAIModel = process.env.OPENAI_MODEL || "gpt-4.1-mini";

import "server-only";

import { prisma } from "@/lib/prisma/client";
import { fallbackQuestions, fallbackTriggers } from "@/lib/data/fallback";
import type { LibraryQuestion, TriggerCard } from "@/lib/types/library";

export async function getLibraryQuestions(): Promise<LibraryQuestion[]> {
  if (!process.env.DATABASE_URL) {
    return fallbackQuestions;
  }

  try {
    const questions = await prisma.question.findMany({
      orderBy: [{ topic: "asc" }, { subtopic: "asc" }, { year: "desc" }],
    });

    if (!questions.length) {
      return fallbackQuestions;
    }

    return questions.map((question) => ({
      id: question.id,
      topic: question.topic,
      subtopic: question.subtopic,
      question: question.question,
      difficulty: question.difficulty,
      year: question.year,
      paper: question.paper,
      tags: question.tags,
    }));
  } catch {
    return fallbackQuestions;
  }
}

export async function getTriggerCards(): Promise<TriggerCard[]> {
  if (!process.env.DATABASE_URL) {
    return fallbackTriggers;
  }

  try {
    const triggers = await prisma.trigger.findMany({
      orderBy: [{ topic: "asc" }, { pattern: "asc" }],
    });

    if (!triggers.length) {
      return fallbackTriggers;
    }

    return triggers.map((trigger) => ({
      id: trigger.id,
      topic: trigger.topic,
      pattern: trigger.pattern,
      thinking: trigger.thinking,
      tags: trigger.tags,
    }));
  } catch {
    return fallbackTriggers;
  }
}

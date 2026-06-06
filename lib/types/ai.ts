import { z } from "zod";

const nonEmptyString = z.string().trim().min(1);
const stringList = z.array(nonEmptyString).min(1);

export const DiagnosisSchema = z.object({
  primaryTopic: nonEmptyString,
  subtopics: stringList,
  hiddenConcepts: stringList,
  triggerPatterns: stringList,
  examinerIntentions: stringList,
  fastestStrategy: stringList,
  commonTraps: stringList,
  markLossRisks: stringList,
  relatedTopics: stringList,
  difficulty: nonEmptyString,
  estimatedTimeMinutes: nonEmptyString,
  similarQuestionTypes: stringList,
});

export const SimilarQuestionSchema = z.object({
  difficulty: nonEmptyString,
  question: nonEmptyString,
});

export const SimilarQuestionsSchema = z.object({
  questions: z.array(SimilarQuestionSchema).length(5),
});

export const WeaknessAnalysisSchema = z.object({
  algebraErrors: z.array(nonEmptyString),
  methodErrors: z.array(nonEmptyString),
  examTechniqueIssues: z.array(nonEmptyString),
  lostMarks: z.array(nonEmptyString),
  improvements: z.array(nonEmptyString),
  overallAssessment: nonEmptyString,
});

export type Diagnosis = z.infer<typeof DiagnosisSchema>;
export type SimilarQuestions = z.infer<typeof SimilarQuestionsSchema>;
export type WeaknessAnalysis = z.infer<typeof WeaknessAnalysisSchema>;

export type ActionResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: string; status?: number };

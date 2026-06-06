import type { Metadata } from "next";

import { RecognitionTrainer } from "@/components/recognition/recognition-trainer";
import { PageFrame } from "@/components/site-shell";
import { getLibraryQuestions } from "@/lib/data/library";

export const metadata: Metadata = { title: "Rapid Recognition" };

export default async function RecognitionPage() {
  const questions = await getLibraryQuestions();

  return (
    <PageFrame>
      <div className="mb-8 max-w-3xl">
        <h1 className="text-4xl font-semibold tracking-tight">Rapid recognition mode</h1>
        <p className="mt-3 text-muted-foreground">Train instant topic and method identification with a 15-second timer, reveal, score, and local accuracy tracking.</p>
      </div>
      <RecognitionTrainer questions={questions} />
    </PageFrame>
  );
}

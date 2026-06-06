import type { Metadata } from "next";

import { LibraryClient } from "@/components/question-library/library-client";
import { PageFrame } from "@/components/site-shell";
import { getLibraryQuestions } from "@/lib/data/library";

export const metadata: Metadata = { title: "Question Library" };

export default async function LibraryPage() {
  const questions = await getLibraryQuestions();

  return (
    <PageFrame>
      <div className="mb-8 max-w-3xl">
        <h1 className="text-4xl font-semibold tracking-tight">Question library</h1>
        <p className="mt-3 text-muted-foreground">Search, filter, sort, and paginate seeded Cambridge 9709 P3-style question records by topic, difficulty, paper, and tags.</p>
      </div>
      <LibraryClient questions={questions} />
    </PageFrame>
  );
}

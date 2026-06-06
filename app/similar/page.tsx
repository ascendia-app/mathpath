import type { Metadata } from "next";

import { QuestionWorkspace } from "@/components/diagnosis/question-workspace";
import { PageFrame } from "@/components/site-shell";

export const metadata: Metadata = { title: "Similar Questions" };

export default function SimilarPage() {
  return (
    <PageFrame>
      <div className="mb-8 max-w-3xl">
        <h1 className="text-4xl font-semibold tracking-tight">Similar question generator</h1>
        <p className="mt-3 text-muted-foreground">Generate five Cambridge-style questions preserving the same hidden structure, with increasing difficulty and no solutions.</p>
      </div>
      <QuestionWorkspace compact />
    </PageFrame>
  );
}

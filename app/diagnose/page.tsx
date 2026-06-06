import type { Metadata } from "next";

import { QuestionWorkspace } from "@/components/diagnosis/question-workspace";
import { PageFrame } from "@/components/site-shell";

export const metadata: Metadata = { title: "Diagnose Question" };

export default function DiagnosePage() {
  return (
    <PageFrame>
      <div className="mb-8 max-w-3xl">
        <h1 className="text-4xl font-semibold tracking-tight">Question diagnosis</h1>
        <p className="mt-3 text-muted-foreground">Identify topic, hidden concepts, examiner intentions, trigger patterns, traps, and fastest route without solving the question.</p>
      </div>
      <QuestionWorkspace />
    </PageFrame>
  );
}

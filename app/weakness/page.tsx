import type { Metadata } from "next";

import { PageFrame } from "@/components/site-shell";
import { WeaknessAnalyzer } from "@/components/weakness/weakness-analyzer";

export const metadata: Metadata = { title: "Weakness Analysis" };

export default function WeaknessPage() {
  return (
    <PageFrame>
      <div className="mb-8 max-w-3xl">
        <h1 className="text-4xl font-semibold tracking-tight">Weakness analysis</h1>
        <p className="mt-3 text-muted-foreground">Pinpoint algebra errors, method errors, exam technique issues, likely mark loss, and improvement priorities.</p>
      </div>
      <WeaknessAnalyzer />
    </PageFrame>
  );
}

import type { Metadata } from "next";

import { TriggerClient } from "@/components/recognition/trigger-client";
import { PageFrame } from "@/components/site-shell";
import { getTriggerCards } from "@/lib/data/library";

export const metadata: Metadata = { title: "Trigger Database" };

export default async function TriggersPage() {
  const triggers = await getTriggerCards();

  return (
    <PageFrame>
      <div className="mb-8 max-w-3xl">
        <h1 className="text-4xl font-semibold tracking-tight">Trigger database</h1>
        <p className="mt-3 text-muted-foreground">Search instant if-you-see / think flashcards for high-value P3 recognition patterns.</p>
      </div>
      <TriggerClient triggers={triggers} />
    </PageFrame>
  );
}

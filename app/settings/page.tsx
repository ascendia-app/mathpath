import type { Metadata } from "next";

import { SettingsPanel } from "@/components/settings/settings-panel";
import { PageFrame } from "@/components/site-shell";

export const metadata: Metadata = { title: "Settings" };

export default function SettingsPage() {
  return (
    <PageFrame>
      <div className="mb-8 max-w-3xl">
        <h1 className="text-4xl font-semibold tracking-tight">Settings</h1>
        <p className="mt-3 text-muted-foreground">Configure theme preferences and review production service requirements.</p>
      </div>
      <SettingsPanel />
    </PageFrame>
  );
}

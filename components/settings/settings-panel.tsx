"use client";

import { useTheme } from "next-themes";
import { Database, KeyRound, Palette, ShieldCheck } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export function SettingsPanel() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card className="glass-panel">
        <CardHeader>
          <Palette className="h-5 w-5 text-muted-foreground" />
          <CardTitle>Theme</CardTitle>
          <CardDescription>Choose the interface theme used for long study sessions.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-2">
          <Label htmlFor="theme">Appearance</Label>
          <Select value={theme} onValueChange={setTheme}>
            <SelectTrigger id="theme"><SelectValue placeholder="Theme" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="system">System</SelectItem>
              <SelectItem value="light">Light</SelectItem>
              <SelectItem value="dark">Dark</SelectItem>
            </SelectContent>
          </Select>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <ShieldCheck className="h-5 w-5 text-muted-foreground" />
          <CardTitle>Production readiness</CardTitle>
          <CardDescription>Deployment checks for AI, database, and rate limiting.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3 text-sm text-muted-foreground">
          <p className="flex items-center gap-2"><KeyRound className="h-4 w-4" /> OpenAI key required for AI workflows.</p>
          <p className="flex items-center gap-2"><Database className="h-4 w-4" /> PostgreSQL required for seeded library data.</p>
          <p className="flex items-center gap-2"><ShieldCheck className="h-4 w-4" /> Upstash Redis required for production rate limits.</p>
          <Badge className="w-fit" variant="outline">20 requests/hour per AI feature</Badge>
        </CardContent>
      </Card>
    </div>
  );
}

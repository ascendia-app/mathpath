"use client";

import { useMemo, useState } from "react";
import { Search, Zap } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { TriggerCard } from "@/lib/types/library";

export function TriggerClient({ triggers }: { triggers: TriggerCard[] }) {
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState("all");
  const topics = useMemo(() => Array.from(new Set(triggers.map((trigger) => trigger.topic))).sort(), [triggers]);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return triggers.filter((trigger) => {
      const haystack = [trigger.topic, trigger.pattern, trigger.thinking, ...trigger.tags].join(" ").toLowerCase();
      return (!normalized || haystack.includes(normalized)) && (topic === "all" || trigger.topic === topic);
    });
  }, [query, topic, triggers]);

  return (
    <div className="grid gap-6">
      <Card className="glass-panel">
        <CardContent className="grid gap-3 p-4 md:grid-cols-[1.5fr_1fr]">
          <label className="relative">
            <span className="sr-only">Search trigger database</span>
            <Search className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input className="pl-9" placeholder="Search if-you-see patterns..." value={query} onChange={(event) => setQuery(event.target.value)} />
          </label>
          <Select value={topic} onValueChange={setTopic}>
            <SelectTrigger aria-label="Filter triggers by topic"><SelectValue placeholder="Topic" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All topics</SelectItem>
              {topics.map((item) => <SelectItem key={item} value={item}>{item}</SelectItem>)}
            </SelectContent>
          </Select>
        </CardContent>
      </Card>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((trigger) => (
          <Card key={trigger.id} className="group h-full transition hover:-translate-y-0.5 hover:shadow-premium">
            <CardHeader>
              <div className="flex items-center justify-between gap-3">
                <Badge variant="outline">{trigger.topic}</Badge>
                <Zap className="h-4 w-4 text-muted-foreground" />
              </div>
              <CardTitle className="text-lg">If you see {trigger.pattern}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="rounded-xl border bg-muted/40 p-4 text-sm leading-6">Think: {trigger.thinking}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {trigger.tags.map((tag) => <Badge key={tag} variant="muted">{tag}</Badge>)}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

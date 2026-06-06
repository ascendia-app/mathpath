"use client";

import { motion } from "framer-motion";
import { AlertTriangle, Brain, Clock, GitBranch, Lightbulb, Route, SearchCheck, Target, Timer, Workflow, Zap } from "lucide-react";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Diagnosis } from "@/lib/types/ai";

const sections = [
  { key: "primaryTopic", title: "Primary Topic", icon: Target },
  { key: "subtopics", title: "Subtopics", icon: GitBranch },
  { key: "hiddenConcepts", title: "Hidden Concepts", icon: Brain },
  { key: "triggerPatterns", title: "Trigger Patterns", icon: Zap },
  { key: "examinerIntentions", title: "Examiner Intentions", icon: SearchCheck },
  { key: "fastestStrategy", title: "Fastest Strategy", icon: Route },
  { key: "commonTraps", title: "Common Traps", icon: AlertTriangle },
  { key: "markLossRisks", title: "Mark Loss Risks", icon: Workflow },
  { key: "relatedTopics", title: "Related Topics", icon: Lightbulb },
  { key: "difficulty", title: "Difficulty", icon: Timer },
  { key: "estimatedTimeMinutes", title: "Estimated Time", icon: Clock },
  { key: "similarQuestionTypes", title: "Similar Question Types", icon: GitBranch },
] as const;

function renderValue(value: string | string[]) {
  if (Array.isArray(value)) {
    return (
      <ul className="grid gap-2 text-sm text-muted-foreground">
        {value.map((item) => (
          <li key={item} className="rounded-lg border bg-background/70 p-3 leading-6">
            {item}
          </li>
        ))}
      </ul>
    );
  }

  return <p className="rounded-lg border bg-background/70 p-3 text-sm leading-6 text-muted-foreground">{value}</p>;
}

export function DiagnosisResult({ diagnosis }: { diagnosis: Diagnosis }) {
  return (
    <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
      <Card className="glass-panel">
        <CardHeader className="gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <Badge>{diagnosis.primaryTopic}</Badge>
            <Badge variant="outline">{diagnosis.difficulty}</Badge>
            <Badge variant="muted">{diagnosis.estimatedTimeMinutes} min</Badge>
          </div>
          <CardTitle className="text-2xl tracking-tight">Examiner diagnosis</CardTitle>
        </CardHeader>
        <CardContent>
          <Accordion type="multiple" defaultValue={["primaryTopic", "triggerPatterns", "fastestStrategy"]} className="space-y-3">
            {sections.map((section) => {
              const Icon = section.icon;
              const value = diagnosis[section.key];
              return (
                <AccordionItem key={section.key} value={section.key} className="rounded-xl border bg-card px-4">
                  <AccordionTrigger className="hover:no-underline">
                    <span className="flex items-center gap-3">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted">
                        <Icon className="h-4 w-4" />
                      </span>
                      {section.title}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent>{renderValue(value)}</AccordionContent>
                </AccordionItem>
              );
            })}
          </Accordion>
        </CardContent>
      </Card>
    </motion.div>
  );
}

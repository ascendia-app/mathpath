"use client";

import { useState, useTransition } from "react";
import { AlertCircle, Loader2, Target } from "lucide-react";

import { analyzeWeaknessAction } from "@/actions/weakness";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import type { WeaknessAnalysis } from "@/lib/types/ai";

const categories = [
  ["algebraErrors", "Algebra Errors"],
  ["methodErrors", "Method Errors"],
  ["examTechniqueIssues", "Exam Technique Issues"],
  ["lostMarks", "Likely Lost Marks"],
  ["improvements", "Improvements"],
] as const;

export function WeaknessAnalyzer() {
  const [question, setQuestion] = useState("");
  const [solution, setSolution] = useState("");
  const [analysis, setAnalysis] = useState<WeaknessAnalysis | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function runAnalysis() {
    setError(null);
    setAnalysis(null);
    startTransition(async () => {
      const result = await analyzeWeaknessAction(question, solution);
      if (result.ok) {
        setAnalysis(result.data);
      } else {
        setError(result.error);
      }
    });
  }

  return (
    <div className="grid gap-6">
      <Card className="glass-panel">
        <CardHeader>
          <CardTitle className="text-2xl">Weakness analysis</CardTitle>
          <CardDescription>Compare a question with a student attempt. Feedback focuses on diagnosis, not full solutions.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          <Textarea aria-label="Question" placeholder="Paste the original Cambridge 9709 P3 question..." value={question} onChange={(event) => setQuestion(event.target.value)} />
          <Textarea aria-label="Student solution" placeholder="Paste the student's attempted solution..." value={solution} onChange={(event) => setSolution(event.target.value)} />
          <Button onClick={runAnalysis} disabled={isPending}>
            {isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Target className="h-4 w-4" />}
            Analyze Weaknesses
          </Button>
          {error ? <Alert variant="error" icon={<AlertCircle className="h-4 w-4" />} title="Analysis failed" description={error} /> : null}
        </CardContent>
      </Card>
      {analysis ? (
        <Card>
          <CardHeader>
            <Badge className="w-fit">Overall assessment</Badge>
            <CardTitle>{analysis.overallAssessment}</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-2">
            {categories.map(([key, label]) => (
              <div key={key} className="rounded-xl border p-4">
                <h3 className="font-semibold">{label}</h3>
                <ul className="mt-3 grid gap-2 text-sm text-muted-foreground">
                  {analysis[key].length ? analysis[key].map((item) => <li key={item}>• {item}</li>) : <li>No major issue identified.</li>}
                </ul>
              </div>
            ))}
          </CardContent>
        </Card>
      ) : null}
    </div>
  );
}

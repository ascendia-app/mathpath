"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { AlertCircle, BrainCircuit, Loader2, Sparkles, Target } from "lucide-react";

import { diagnoseQuestionAction } from "@/actions/diagnose";
import { generateSimilarQuestionsAction } from "@/actions/similar";
import { DiagnosisResult } from "@/components/diagnosis/diagnosis-result";
import { SimilarQuestionsResult } from "@/components/diagnosis/similar-questions-result";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import type { Diagnosis, SimilarQuestions } from "@/lib/types/ai";

export function QuestionWorkspace({ compact = false }: { compact?: boolean }) {
  const router = useRouter();
  const [question, setQuestion] = useState("");
  const [diagnosis, setDiagnosis] = useState<Diagnosis | null>(null);
  const [similar, setSimilar] = useState<SimilarQuestions | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [mode, setMode] = useState<"diagnosis" | "similar" | null>(null);
  const [isPending, startTransition] = useTransition();

  function runDiagnosis() {
    setError(null);
    setSuccess(null);
    setSimilar(null);
    setMode("diagnosis");
    startTransition(async () => {
      const result = await diagnoseQuestionAction(question);
      if (result.ok) {
        setDiagnosis(result.data);
        setSuccess("Diagnosis complete. Expand each card to inspect examiner intent.");
      } else {
        setError(result.error);
      }
      setMode(null);
    });
  }

  function runSimilar() {
    setError(null);
    setSuccess(null);
    setDiagnosis(null);
    setMode("similar");
    startTransition(async () => {
      const result = await generateSimilarQuestionsAction(question);
      if (result.ok) {
        setSimilar(result.data);
        setSuccess("Generated five examiner-style questions without solutions.");
      } else {
        setError(result.error);
      }
      setMode(null);
    });
  }

  return (
    <div className="grid gap-6">
      <Card className="glass-panel">
        <CardHeader>
          <CardTitle className="text-2xl">Question intelligence workspace</CardTitle>
          <CardDescription>Paste a Cambridge 9709 P3 question. The engine diagnoses structure and strategy without solving it.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          <Textarea
            aria-label="Cambridge 9709 P3 question"
            className={compact ? "min-h-40" : "min-h-56 text-base"}
            placeholder="Paste a Cambridge 9709 P3 question here..."
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
          />
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button onClick={runDiagnosis} disabled={isPending} className="sm:flex-1">
              {isPending && mode === "diagnosis" ? <Loader2 className="h-4 w-4 animate-spin" /> : <BrainCircuit className="h-4 w-4" />}
              Diagnose Question
            </Button>
            <Button onClick={runSimilar} disabled={isPending} variant="secondary" className="sm:flex-1">
              {isPending && mode === "similar" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
              Generate Similar Questions
            </Button>
            <Button onClick={() => router.push("/weakness")} disabled={isPending} variant="outline" className="sm:flex-1">
              <Target className="h-4 w-4" />
              Weakness Analysis
            </Button>
          </div>
          {error ? <Alert variant="error" icon={<AlertCircle className="h-4 w-4" />} title="Request failed" description={error} /> : null}
          {success ? <Alert variant="success" title="Success" description={success} /> : null}
        </CardContent>
      </Card>
      {diagnosis ? <DiagnosisResult diagnosis={diagnosis} /> : null}
      {similar ? <SimilarQuestionsResult result={similar} /> : null}
    </div>
  );
}

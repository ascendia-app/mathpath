"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { CheckCircle2, RotateCcw, TimerReset } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import type { LibraryQuestion } from "@/lib/types/library";
import { clamp } from "@/lib/utils";

type Score = {
  attempts: number;
  correct: number;
};

function normalize(value: string) {
  return value.trim().toLowerCase();
}

export function RecognitionTrainer({ questions }: { questions: LibraryQuestion[] }) {
  const [index, setIndex] = useState(0);
  const [seconds, setSeconds] = useState(15);
  const [topicGuess, setTopicGuess] = useState("");
  const [methodGuess, setMethodGuess] = useState("");
  const [revealed, setRevealed] = useState(false);
  const [score, setScore] = useState<Score>({ attempts: 0, correct: 0 });

  useEffect(() => {
    const stored = localStorage.getItem("p3-recognition-score");
    if (stored) {
      setScore(JSON.parse(stored) as Score);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("p3-recognition-score", JSON.stringify(score));
  }, [score]);

  const current = questions[index % questions.length];
  const accuracy = score.attempts ? Math.round((score.correct / score.attempts) * 100) : 0;

  const methodTargets = useMemo(() => current.tags.map(normalize), [current.tags]);

  const isCorrect = useCallback(() => {
    const topicCorrect = normalize(topicGuess) === normalize(current.topic);
    const methodCorrect = methodTargets.some((target) => normalize(methodGuess).includes(target) || target.includes(normalize(methodGuess)));
    return topicCorrect && methodCorrect;
  }, [current.topic, methodGuess, methodTargets, topicGuess]);

  const reveal = useCallback(() => {
    if (revealed) return;
    const correct = isCorrect();
    setScore((value) => ({ attempts: value.attempts + 1, correct: value.correct + (correct ? 1 : 0) }));
    setRevealed(true);
  }, [isCorrect, revealed]);

  useEffect(() => {
    if (revealed) return;
    if (seconds <= 0) {
      reveal();
      return;
    }
    const timer = window.setTimeout(() => setSeconds((value) => value - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [revealed, reveal, seconds]);

  function next() {
    setIndex((value) => (value + 1) % questions.length);
    setSeconds(15);
    setTopicGuess("");
    setMethodGuess("");
    setRevealed(false);
  }

  function resetScore() {
    setScore({ attempts: 0, correct: 0 });
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
      <Card className="glass-panel">
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Badge variant={seconds <= 5 ? "default" : "outline"}>{seconds}s</Badge>
            <Progress value={clamp((seconds / 15) * 100, 0, 100)} className="max-w-48" />
          </div>
          <CardTitle className="text-2xl">Rapid recognition prompt</CardTitle>
          <CardDescription>Identify the topic and method before the timer expires.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          <p className="rounded-2xl border bg-background/80 p-5 text-lg leading-8">{current.question}</p>
          <div className="grid gap-3 sm:grid-cols-2">
            <Input aria-label="Topic guess" placeholder="Topic" value={topicGuess} onChange={(event) => setTopicGuess(event.target.value)} disabled={revealed} />
            <Input aria-label="Method guess" placeholder="Method / hidden structure" value={methodGuess} onChange={(event) => setMethodGuess(event.target.value)} disabled={revealed} />
          </div>
          <div className="flex flex-wrap gap-3">
            <Button onClick={reveal} disabled={revealed}><CheckCircle2 className="h-4 w-4" /> Reveal diagnosis</Button>
            <Button onClick={next} variant="outline"><TimerReset className="h-4 w-4" /> Next prompt</Button>
          </div>
          {revealed ? (
            <div className="grid gap-3 rounded-2xl border bg-muted/40 p-5">
              <p className="font-semibold">Diagnosis reveal</p>
              <p className="text-sm text-muted-foreground">Primary topic: <span className="font-medium text-foreground">{current.topic}</span></p>
              <p className="text-sm text-muted-foreground">Subtopic: <span className="font-medium text-foreground">{current.subtopic}</span></p>
              <p className="text-sm text-muted-foreground">Recognition triggers: {current.tags.join(", ")}</p>
              <p className="text-sm text-muted-foreground">Your attempt was {isCorrect() ? "accurate" : "not yet accurate"}.</p>
            </div>
          ) : null}
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Local training score</CardTitle>
          <CardDescription>Stored in this browser only.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="rounded-xl border p-3"><p className="text-2xl font-semibold">{score.attempts}</p><p className="text-xs text-muted-foreground">Attempts</p></div>
            <div className="rounded-xl border p-3"><p className="text-2xl font-semibold">{score.correct}</p><p className="text-xs text-muted-foreground">Correct</p></div>
            <div className="rounded-xl border p-3"><p className="text-2xl font-semibold">{accuracy}%</p><p className="text-xs text-muted-foreground">Accuracy</p></div>
          </div>
          <Button onClick={resetScore} variant="outline"><RotateCcw className="h-4 w-4" /> Reset score</Button>
        </CardContent>
      </Card>
    </div>
  );
}

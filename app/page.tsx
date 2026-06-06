import Link from "next/link";
import { ArrowRight, BrainCircuit, Clock, Layers3, Sparkles, Target, Zap } from "lucide-react";

import { QuestionWorkspace } from "@/components/diagnosis/question-workspace";
import { PageFrame } from "@/components/site-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const pillars = [
  { title: "Pattern recognition", description: "See the hidden structure before manipulating symbols.", icon: Zap },
  { title: "Examiner thinking", description: "Identify why a Cambridge paper setter chose this form.", icon: BrainCircuit },
  { title: "Strategy selection", description: "Choose the fastest route without being shown the solution.", icon: Clock },
];

export default function HomePage() {
  return (
    <PageFrame>
      <section className="mx-auto max-w-5xl text-center">
        <Badge variant="outline">Cambridge International A-Level Mathematics 9709 Pure Mathematics 3</Badge>
        <h1 className="mt-6 text-balance text-5xl font-semibold tracking-tight md:text-7xl">P3 Diagnosis Engine</h1>
        <p className="mt-5 text-xl text-muted-foreground">Reverse-engineer examiner thinking.</p>
        <p className="mx-auto mt-6 max-w-3xl text-balance text-lg leading-8 text-muted-foreground">
          Stop solving questions blindly. Learn how Cambridge examiners think. Learn pattern recognition. Learn trigger identification. Learn hidden concepts.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button asChild size="lg"><Link href="/diagnose">Start diagnosis <ArrowRight className="h-4 w-4" /></Link></Button>
          <Button asChild size="lg" variant="outline"><Link href="/recognition">Rapid recognition</Link></Button>
        </div>
      </section>

      <section className="mt-14 grid gap-4 md:grid-cols-3">
        {pillars.map((pillar) => (
          <Card key={pillar.title} className="glass-panel text-left">
            <CardHeader>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <pillar.icon className="h-5 w-5" />
              </div>
              <CardTitle>{pillar.title}</CardTitle>
            </CardHeader>
            <CardContent className="text-sm leading-6 text-muted-foreground">{pillar.description}</CardContent>
          </Card>
        ))}
      </section>

      <section className="mt-14">
        <QuestionWorkspace />
      </section>

      <section className="mt-14 grid gap-4 md:grid-cols-3">
        <Card><CardHeader><Layers3 className="h-5 w-5 text-muted-foreground" /><CardTitle>Library</CardTitle></CardHeader><CardContent><Button asChild variant="outline"><Link href="/library">Browse questions</Link></Button></CardContent></Card>
        <Card><CardHeader><Sparkles className="h-5 w-5 text-muted-foreground" /><CardTitle>Similar questions</CardTitle></CardHeader><CardContent><Button asChild variant="outline"><Link href="/similar">Generate practice</Link></Button></CardContent></Card>
        <Card><CardHeader><Target className="h-5 w-5 text-muted-foreground" /><CardTitle>Weakness analysis</CardTitle></CardHeader><CardContent><Button asChild variant="outline"><Link href="/weakness">Analyze attempt</Link></Button></CardContent></Card>
      </section>
    </PageFrame>
  );
}

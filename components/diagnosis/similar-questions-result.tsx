"use client";

import { motion } from "framer-motion";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { SimilarQuestions } from "@/lib/types/ai";

export function SimilarQuestionsResult({ result }: { result: SimilarQuestions }) {
  return (
    <div className="grid gap-4">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight">Similar examiner-style questions</h2>
        <p className="mt-2 text-sm text-muted-foreground">No solutions are included. Difficulty increases across the set.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {result.questions.map((item, index) => (
          <motion.div key={`${item.difficulty}-${index}`} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25, delay: index * 0.04 }}>
            <Card className="h-full">
              <CardHeader>
                <div className="flex items-center justify-between gap-3">
                  <CardTitle className="text-base">Question {index + 1}</CardTitle>
                  <Badge variant="outline">{item.difficulty}</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="leading-7 text-muted-foreground">{item.question}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

"use client";

import { useMemo, useState } from "react";
import { ArrowDownAZ, Search } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { LibraryQuestion } from "@/lib/types/library";

const pageSize = 6;

export function LibraryClient({ questions }: { questions: LibraryQuestion[] }) {
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState("all");
  const [difficulty, setDifficulty] = useState("all");
  const [sort, setSort] = useState("topic");
  const [page, setPage] = useState(1);

  const topics = useMemo(() => Array.from(new Set(questions.map((question) => question.topic))).sort(), [questions]);
  const difficulties = useMemo(() => Array.from(new Set(questions.map((question) => question.difficulty))).sort(), [questions]);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const result = questions.filter((question) => {
      const haystack = [question.topic, question.subtopic, question.question, question.difficulty, question.paper ?? "", ...question.tags].join(" ").toLowerCase();
      return (!normalized || haystack.includes(normalized)) && (topic === "all" || question.topic === topic) && (difficulty === "all" || question.difficulty === difficulty);
    });

    return [...result].sort((a, b) => {
      if (sort === "year") return (b.year ?? 0) - (a.year ?? 0);
      if (sort === "difficulty") return a.difficulty.localeCompare(b.difficulty);
      return `${a.topic}${a.subtopic}`.localeCompare(`${b.topic}${b.subtopic}`);
    });
  }, [difficulty, query, questions, sort, topic]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const visible = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  function updateFilter(callback: () => void) {
    callback();
    setPage(1);
  }

  return (
    <div className="grid gap-6">
      <Card className="glass-panel">
        <CardContent className="grid gap-3 p-4 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <label className="relative">
            <span className="sr-only">Search library</span>
            <Search className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input className="pl-9" placeholder="Search topic, tag, or question..." value={query} onChange={(event) => updateFilter(() => setQuery(event.target.value))} />
          </label>
          <Select value={topic} onValueChange={(value) => updateFilter(() => setTopic(value))}>
            <SelectTrigger aria-label="Filter by topic"><SelectValue placeholder="Topic" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All topics</SelectItem>
              {topics.map((item) => <SelectItem key={item} value={item}>{item}</SelectItem>)}
            </SelectContent>
          </Select>
          <Select value={difficulty} onValueChange={(value) => updateFilter(() => setDifficulty(value))}>
            <SelectTrigger aria-label="Filter by difficulty"><SelectValue placeholder="Difficulty" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All difficulty</SelectItem>
              {difficulties.map((item) => <SelectItem key={item} value={item}>{item}</SelectItem>)}
            </SelectContent>
          </Select>
          <Select value={sort} onValueChange={setSort}>
            <SelectTrigger aria-label="Sort questions"><SelectValue placeholder="Sort" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="topic">Topic</SelectItem>
              <SelectItem value="year">Year</SelectItem>
              <SelectItem value="difficulty">Difficulty</SelectItem>
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      <div className="flex items-center justify-between gap-4 text-sm text-muted-foreground">
        <p>{filtered.length} questions found</p>
        <p className="flex items-center gap-2"><ArrowDownAZ className="h-4 w-4" /> Sorted by {sort}</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {visible.map((question) => (
          <Card key={question.id} className="h-full">
            <CardHeader>
              <div className="flex flex-wrap gap-2">
                <Badge>{question.topic}</Badge>
                <Badge variant="outline">{question.difficulty}</Badge>
                {question.paper ? <Badge variant="muted">{question.paper}</Badge> : null}
              </div>
              <CardTitle className="text-lg">{question.subtopic}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="leading-7 text-muted-foreground">{question.question}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {question.tags.map((tag) => <Badge key={tag} variant="outline">{tag}</Badge>)}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="flex items-center justify-between">
        <Button variant="outline" onClick={() => setPage((value) => Math.max(1, value - 1))} disabled={currentPage === 1}>Previous</Button>
        <p className="text-sm text-muted-foreground">Page {currentPage} of {totalPages}</p>
        <Button variant="outline" onClick={() => setPage((value) => Math.min(totalPages, value + 1))} disabled={currentPage === totalPages}>Next</Button>
      </div>
    </div>
  );
}

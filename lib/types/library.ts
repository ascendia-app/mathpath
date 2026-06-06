export type LibraryQuestion = {
  id: string;
  topic: string;
  subtopic: string;
  question: string;
  difficulty: string;
  year: number | null;
  paper: string | null;
  tags: string[];
};

export type TriggerCard = {
  id: string;
  topic: string;
  pattern: string;
  thinking: string;
  tags: string[];
};

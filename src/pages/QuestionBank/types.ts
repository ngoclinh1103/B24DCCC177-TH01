export type Difficulty = 'Dễ' | 'Trung bình' | 'Khó' | 'Rất khó';

export interface KnowledgeBlock {
  id: string;
  name: string;
}

export interface Subject {
  id: string;
  code: string;
  name: string;
  credits: number;
}

export interface Question {
  id: string;
  subjectId: string;
  content: string;
  difficulty: Difficulty;
  knowledgeBlockId: string;
}

export interface ExamStructure {
  difficulty: Difficulty;
  knowledgeBlockId: string;
  quantity: number;
}

export interface Exam {
  id: string;
  subjectId: string;
  structure: ExamStructure[];
  questions: Question[];
}
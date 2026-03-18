import { KnowledgeBlock, Subject, Question } from './types';

export const knowledgeBlocks: KnowledgeBlock[] = [
  { id: '1', name: 'Tổng quan' },
  { id: '2', name: 'Chuyên sâu' },
];

export const subjects: Subject[] = [
  { id: '1', code: 'IT001', name: 'Cơ sở dữ liệu', credits: 3 },
  { id: '2', code: 'IT002', name: 'Lập trình Web', credits: 3 },
];

export const questions: Question[] = [
  {
    id: 'Q1',
    subjectId: '1',
    content: 'Trình bày khái niệm khóa chính?',
    difficulty: 'Dễ',
    knowledgeBlockId: '1',
  },
  {
    id: 'Q2',
    subjectId: '1',
    content: 'Giải thích chuẩn hóa 3NF?',
    difficulty: 'Khó',
    knowledgeBlockId: '2',
  },
  {
    id: 'Q3',
    subjectId: '2',
    content: 'Trình bày RESTful API?',
    difficulty: 'Trung bình',
    knowledgeBlockId: '1',
  },
];
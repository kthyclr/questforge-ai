export type FileType = 'pdf' | 'docx' | 'pptx' | 'txt';

export interface User {
  id: string;
  name: string;
  avatar: string;
  xp: number;
  level: number;
  streak: number;
  rank: number;
  badges: Badge[];
}

export interface Badge {
  id: string;
  name: string;
  icon: string;
  description: string;
  unlockedAt?: string;
}

export interface StudyFile {
  id: string;
  name: string;
  type: FileType;
  uploadDate: string;
  status: 'processing' | 'ready';
  questions: Question[];
  flashcards: Flashcard[];
}

export interface Question {
  id: string;
  type: 'mcq' | 'tf' | 'fitb' | 'short';
  question: string;
  options?: string[];
  answer: string;
  explanation: string;
}

export interface Flashcard {
  id: string;
  front: string;
  back: string;
  lastReviewed?: string;
  interval: number;
}

export interface LeaderboardEntry {
  id: string;
  name: string;
  avatar: string;
  xp: number;
  rank: number;
}

export type CEFRLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

export interface VocabularyItem {
  word: string;
  definition: string;
  example: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  answerIndex: number;
  explanation: string;
}

export interface Lesson {
  id: string;
  title: string;
  duration: string; // e.g. "10 mins"
  xpReward: number;
  readingText: string;
  quiz: QuizQuestion;
  vocabulary: VocabularyItem[];
}

export interface Module {
  id: string;
  title: string;
  description: string;
  cefrLevel: CEFRLevel;
  lessons: Lesson[];
  isCustom?: boolean; // True if dynamic AI generated course
}

export type Syllabus = Record<CEFRLevel, Module[]>;

export interface GrammarCorrection {
  hasError: boolean;
  original: string;
  corrected: string;
  explanation: string;
  translation: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  audioUrl?: string; // Optional if voice synthesised
  correction?: GrammarCorrection; // Side correction data
}

export interface ChatSession {
  id: string;
  title: string;
  createdAt: string;
  lastActivity: string;
  messages: ChatMessage[];
  roleplayContext?: string; // Scenario description (e.g. "Checking in at a hotel")
  finished?: boolean;
}

export interface Flashcard {
  id: string;
  word: string;
  translation: string;
  definition: string;
  example: string;
  level: CEFRLevel;
  status: 'learning' | 'mastered';
  notes?: string;
  createdAt: string;
}

export interface UserProgress {
  xp: number;
  streak: number;
  lastActiveDate: string | null; // ISO string format YYYY-MM-DD
  completedLessonIds: string[];
  activeLevel: CEFRLevel;
  groqApiKey?: string;
}

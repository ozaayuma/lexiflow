import { UserProgress, Module, Flashcard, ChatSession, ChatMessage, CEFRLevel } from "@/types";

const KEYS = {
  PROGRESS: "lexiflow_progress",
  CUSTOM_MODULES: "lexiflow_custom_modules",
  FLASHCARDS: "lexiflow_flashcards",
  CHAT_SESSIONS: "lexiflow_chat_sessions",
  GROQ_API_KEY: "lexiflow_groq_api_key",
};

const DEFAULT_PROGRESS: UserProgress = {
  xp: 0,
  streak: 0,
  lastActiveDate: null,
  completedLessonIds: [],
  activeLevel: "A1",
};

// Check if window is defined (SSR safety)
const isClient = typeof window !== "undefined";

// --- API KEY STORAGE ---
export function getGroqApiKey(): string {
  if (!isClient) return "";
  return localStorage.getItem(KEYS.GROQ_API_KEY) || "";
}

export function saveGroqApiKey(key: string): void {
  if (!isClient) return;
  localStorage.setItem(KEYS.GROQ_API_KEY, key);
}

export function deleteGroqApiKey(): void {
  if (!isClient) return;
  localStorage.removeItem(KEYS.GROQ_API_KEY);
}

// --- USER PROGRESS STORAGE ---
export function getUserProgress(): UserProgress {
  if (!isClient) return DEFAULT_PROGRESS;
  const raw = localStorage.getItem(KEYS.PROGRESS);
  if (!raw) {
    localStorage.setItem(KEYS.PROGRESS, JSON.stringify(DEFAULT_PROGRESS));
    return DEFAULT_PROGRESS;
  }
  try {
    return JSON.parse(raw);
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveUserProgress(progress: UserProgress): void {
  if (!isClient) return;
  localStorage.setItem(KEYS.PROGRESS, JSON.stringify(progress));
}

export function updateProgressStreak(progress: UserProgress): UserProgress {
  const today = new Date().toISOString().split("T")[0]; // YYYY-MM-DD
  const lastActive = progress.lastActiveDate;

  if (lastActive === today) {
    // Already active today, streak remains the same
    return progress;
  }

  let newStreak = progress.streak;

  if (lastActive) {
    const lastDate = new Date(lastActive);
    const currentDate = new Date(today);
    const diffTime = Math.abs(currentDate.getTime() - lastDate.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 1) {
      // Consecutive day, increment streak!
      newStreak += 1;
    } else if (diffDays > 1) {
      // Broke streak, reset to 1
      newStreak = 1;
    }
  } else {
    // First time activity
    newStreak = 1;
  }

  const updated: UserProgress = {
    ...progress,
    streak: newStreak,
    lastActiveDate: today,
  };
  saveUserProgress(updated);
  return updated;
}

export function addXp(amount: number): UserProgress {
  const progress = getUserProgress();
  const updatedProgress = {
    ...progress,
    xp: progress.xp + amount,
  };
  const withStreak = updateProgressStreak(updatedProgress);
  return withStreak;
}

export function completeLesson(lessonId: string, xpReward: number): UserProgress {
  const progress = getUserProgress();
  if (progress.completedLessonIds.includes(lessonId)) {
    return progress; // Already completed
  }
  const updatedProgress = {
    ...progress,
    completedLessonIds: [...progress.completedLessonIds, lessonId],
    xp: progress.xp + xpReward,
  };
  const withStreak = updateProgressStreak(updatedProgress);
  return withStreak;
}

// --- CUSTOM MODULES STORAGE (CRUD) ---
export function getCustomModules(): Module[] {
  if (!isClient) return [];
  const raw = localStorage.getItem(KEYS.CUSTOM_MODULES);
  if (!raw) return [];
  try {
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function saveCustomModule(module: Module): Module[] {
  if (!isClient) return [];
  const modules = getCustomModules();
  const existsIndex = modules.findIndex((m) => m.id === module.id);
  
  if (existsIndex > -1) {
    modules[existsIndex] = module; // Update
  } else {
    modules.push(module); // Create
  }

  localStorage.setItem(KEYS.CUSTOM_MODULES, JSON.stringify(modules));
  return modules;
}

export function deleteCustomModule(id: string): Module[] {
  if (!isClient) return [];
  const modules = getCustomModules();
  const filtered = modules.filter((m) => m.id !== id);
  localStorage.setItem(KEYS.CUSTOM_MODULES, JSON.stringify(filtered));
  return filtered;
}

// --- FLASHCARDS STORAGE (CRUD) ---
export function getFlashcards(): Flashcard[] {
  if (!isClient) return [];
  const raw = localStorage.getItem(KEYS.FLASHCARDS);
  if (!raw) return [];
  try {
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function saveFlashcard(card: Omit<Flashcard, "id" | "createdAt"> & { id?: string }): Flashcard[] {
  if (!isClient) return [];
  const cards = getFlashcards();
  const now = new Date().toISOString();
  
  const newCard: Flashcard = {
    id: card.id || Math.random().toString(36).substring(2, 9),
    createdAt: now,
    ...card,
  } as Flashcard;

  const existsIndex = cards.findIndex((c) => c.id === newCard.id);
  if (existsIndex > -1) {
    cards[existsIndex] = { ...cards[existsIndex], ...card } as Flashcard; // Update
  } else {
    cards.push(newCard); // Create
  }

  localStorage.setItem(KEYS.FLASHCARDS, JSON.stringify(cards));
  return cards;
}

export function updateFlashcardStatus(id: string, status: "learning" | "mastered"): Flashcard[] {
  if (!isClient) return [];
  const cards = getFlashcards();
  const existsIndex = cards.findIndex((c) => c.id === id);
  if (existsIndex > -1) {
    cards[existsIndex].status = status;
    localStorage.setItem(KEYS.FLASHCARDS, JSON.stringify(cards));
  }
  return cards;
}

export function deleteFlashcard(id: string): Flashcard[] {
  if (!isClient) return [];
  const cards = getFlashcards();
  const filtered = cards.filter((c) => c.id !== id);
  localStorage.setItem(KEYS.FLASHCARDS, JSON.stringify(filtered));
  return filtered;
}

// --- AI CHAT SESSIONS STORAGE (CRUD) ---
export function getChatSessions(): ChatSession[] {
  if (!isClient) return [];
  const raw = localStorage.getItem(KEYS.CHAT_SESSIONS);
  if (!raw) return [];
  try {
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function saveChatSession(session: ChatSession): ChatSession[] {
  if (!isClient) return [];
  const sessions = getChatSessions();
  const existsIndex = sessions.findIndex((s) => s.id === session.id);
  
  if (existsIndex > -1) {
    sessions[existsIndex] = session; // Update
  } else {
    sessions.push(session); // Create
  }

  localStorage.setItem(KEYS.CHAT_SESSIONS, JSON.stringify(sessions));
  return sessions;
}

export function deleteChatSession(id: string): ChatSession[] {
  if (!isClient) return [];
  const sessions = getChatSessions();
  const filtered = sessions.filter((s) => s.id !== id);
  localStorage.setItem(KEYS.CHAT_SESSIONS, JSON.stringify(filtered));
  return filtered;
}

export function createChatSession(title: string, roleplayContext?: string): ChatSession {
  const now = new Date().toISOString();
  const newSession: ChatSession = {
    id: Math.random().toString(36).substring(2, 9),
    title,
    createdAt: now,
    lastActivity: now,
    messages: [],
    roleplayContext,
  };
  saveChatSession(newSession);
  return newSession;
}

export function addMessageToSession(sessionId: string, message: Omit<ChatMessage, "id" | "timestamp">): ChatSession | null {
  if (!isClient) return null;
  const sessions = getChatSessions();
  const existsIndex = sessions.findIndex((s) => s.id === sessionId);
  
  if (existsIndex > -1) {
    const newMessage: ChatMessage = {
      id: Math.random().toString(36).substring(2, 9),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      ...message,
    };
    
    sessions[existsIndex].messages.push(newMessage);
    sessions[existsIndex].lastActivity = new Date().toISOString();
    
    localStorage.setItem(KEYS.CHAT_SESSIONS, JSON.stringify(sessions));
    return sessions[existsIndex];
  }
  return null;
}

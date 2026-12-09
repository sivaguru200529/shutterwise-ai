import type { QuizScoreRecord } from "../types/photography";

export const LEGACY_LESSONS_STORAGE_KEY = "shutterwise_completed_lessons_v1";
export const PHASE5_LESSONS_STORAGE_KEY = "shutterwise_phase5_completed_v1";
export const PHASE6_LESSONS_STORAGE_KEY = "shutterwise_phase6_completed_v1";
export const PHASE6_CHECKLISTS_STORAGE_KEY = "shutterwise_phase6_checklists_v1";
export const QUIZ_SCORES_STORAGE_KEY = "shutterwise_quiz_scores_v1";

export const PHASE6_TOTAL_LESSONS = 9;
export const PHASE6_TOTAL_CHALLENGES = 8;
export const PHASE6_TOTAL_TRACK_ITEMS = PHASE6_TOTAL_LESSONS + PHASE6_TOTAL_CHALLENGES;

function safeReadArray(key: string): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === "string" && item.trim() !== "")
      : [];
  } catch {
    return [];
  }
}

function safeWriteJson(key: string, value: unknown): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private browsing errors cleanly
  }
}

export function getPhase5CompletedLessons(): string[] {
  return safeReadArray(PHASE5_LESSONS_STORAGE_KEY);
}

export function isPhase5LessonCompleted(lessonId: string): boolean {
  return getPhase5CompletedLessons().includes(lessonId);
}

export function togglePhase5LessonCompleted(lessonId: string): {
  completed: boolean;
  allCompleted: string[];
} {
  const current = Array.from(new Set(getPhase5CompletedLessons()));
  const exists = current.includes(lessonId);
  const updated = exists ? current.filter((id) => id !== lessonId) : [...current, lessonId];
  safeWriteJson(PHASE5_LESSONS_STORAGE_KEY, updated);
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("shutterwise_progress_updated"));
  }
  return { completed: !exists, allCompleted: updated };
}

export function getPhase6CompletedItems(): string[] {
  return Array.from(new Set(safeReadArray(PHASE6_LESSONS_STORAGE_KEY)));
}

export function isPhase6ItemCompleted(itemId: string): boolean {
  return getPhase6CompletedItems().includes(itemId);
}

export function togglePhase6ItemCompleted(itemId: string): {
  completed: boolean;
  allCompleted: string[];
} {
  const current = getPhase6CompletedItems();
  const exists = current.includes(itemId);
  const updated = exists
    ? current.filter((id) => id !== itemId)
    : Array.from(new Set([...current, itemId]));
  safeWriteJson(PHASE6_LESSONS_STORAGE_KEY, updated);
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("shutterwise_progress_updated"));
  }
  return { completed: !exists, allCompleted: updated };
}

export function getChallengeChecklistMap(): Record<string, number[]> {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(PHASE6_CHECKLISTS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
    const clean: Record<string, number[]> = {};
    for (const [k, v] of Object.entries(parsed)) {
      if (Array.isArray(v)) {
        clean[k] = Array.from(
          new Set(v.filter((item): item is number => typeof item === "number" && Number.isInteger(item)))
        );
      }
    }
    return clean;
  } catch {
    return {};
  }
}

export function toggleChallengeChecklistStep(challengeId: string, stepIndex: number): number[] {
  const map = getChallengeChecklistMap();
  const prev = map[challengeId] ?? [];
  const next = prev.includes(stepIndex)
    ? prev.filter((idx) => idx !== stepIndex)
    : [...prev, stepIndex];
  const updated = { ...map, [challengeId]: next };
  safeWriteJson(PHASE6_CHECKLISTS_STORAGE_KEY, updated);
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("shutterwise_progress_updated"));
  }
  return next;
}

export function getQuizScoresMap(): Record<string, QuizScoreRecord> {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(QUIZ_SCORES_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
    const clean: Record<string, QuizScoreRecord> = {};
    for (const [k, v] of Object.entries(parsed)) {
      if (
        v &&
        typeof v === "object" &&
        typeof (v as QuizScoreRecord).score === "number" &&
        typeof (v as QuizScoreRecord).total === "number" &&
        typeof (v as QuizScoreRecord).percentage === "number"
      ) {
        clean[k] = v as QuizScoreRecord;
      }
    }
    return clean;
  } catch {
    return {};
  }
}

export function saveQuizScore(record: QuizScoreRecord): Record<string, QuizScoreRecord> {
  const map = getQuizScoresMap();
  const prev = map[record.quizId];
  const totalAttempts = (prev?.attempts ?? 0) + 1;
  // Preserve best percentage while tracking cumulative quiz attempts
  const nextRecord: QuizScoreRecord =
    prev && prev.percentage > record.percentage
      ? {
          ...record,
          percentage: prev.percentage,
          score: prev.score,
          total: prev.total,
          attempts: totalAttempts,
        }
      : {
          ...record,
          attempts: totalAttempts,
        };

  const updated = { ...map, [record.quizId]: nextRecord };
  safeWriteJson(QUIZ_SCORES_STORAGE_KEY, updated);
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("shutterwise_progress_updated"));
  }
  return updated;
}

export function getPhase6ProgressSummary(): {
  completedLessons: number;
  completedChallenges: number;
  totalCompleted: number;
  totalItems: number;
  percentage: number;
  bestQuizPct: number | null;
  quizAttempts: number;
} {
  const items = getPhase6CompletedItems();
  const completedLessons = Math.min(
    PHASE6_TOTAL_LESSONS,
    items.filter((id) => id.startsWith("lighting:")).length
  );
  const completedChallenges = Math.min(
    PHASE6_TOTAL_CHALLENGES,
    items.filter((id) => id.startsWith("challenge:")).length
  );
  const totalCompleted = completedLessons + completedChallenges;
  const percentage = Math.round((totalCompleted / PHASE6_TOTAL_TRACK_ITEMS) * 100);

  const phase6Scores = Object.values(getQuizScoresMap()).filter((s) =>
    s.quizId.startsWith("phase6-")
  );
  const bestQuizPct =
    phase6Scores.length > 0 ? Math.max(...phase6Scores.map((s) => s.percentage)) : null;
  const quizAttempts = phase6Scores.reduce((acc, s) => acc + (s.attempts ?? 1), 0);

  return {
    completedLessons,
    completedChallenges,
    totalCompleted,
    totalItems: PHASE6_TOTAL_TRACK_ITEMS,
    percentage,
    bestQuizPct,
    quizAttempts,
  };
}

export function clearQuizScores(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(QUIZ_SCORES_STORAGE_KEY);
    window.dispatchEvent(new Event("shutterwise_progress_updated"));
  } catch {
    // ignore
  }
}

export function getLegacyLessonsCount(): number {
  return safeReadArray(LEGACY_LESSONS_STORAGE_KEY).length;
}

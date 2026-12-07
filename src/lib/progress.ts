import type { QuizScoreRecord } from "../types/photography";

export const LEGACY_LESSONS_STORAGE_KEY = "shutterwise_completed_lessons_v1";
export const PHASE5_LESSONS_STORAGE_KEY = "shutterwise_phase5_completed_v1";
export const QUIZ_SCORES_STORAGE_KEY = "shutterwise_quiz_scores_v1";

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
  const current = getPhase5CompletedLessons();
  const exists = current.includes(lessonId);
  const updated = exists ? current.filter((id) => id !== lessonId) : [...current, lessonId];
  safeWriteJson(PHASE5_LESSONS_STORAGE_KEY, updated);
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("shutterwise_progress_updated"));
  }
  return { completed: !exists, allCompleted: updated };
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
  // Preserve best percentage while storing latest timestamp/attempt details if improved or new
  const nextRecord: QuizScoreRecord =
    prev && prev.percentage > record.percentage
      ? { ...record, percentage: prev.percentage, score: prev.score, total: prev.total }
      : record;

  const updated = { ...map, [record.quizId]: nextRecord };
  safeWriteJson(QUIZ_SCORES_STORAGE_KEY, updated);
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("shutterwise_progress_updated"));
  }
  return updated;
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

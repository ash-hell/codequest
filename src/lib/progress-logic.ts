// Logique pure (sans React ni stockage) : testée par progress-logic.test.ts.

export const DAILY_GOAL = 1; // une petite leçon par jour

export type ProgressState = {
  completed: string[];
  xp: number;
  streak: number;
  lastActiveDay: string | null; // "AAAA-M-J" en heure locale
  doneToday: number; // leçons terminées le jour lastActiveDay
  lastCourseId: string | null;
  bestStreak: number;
  /** Lessons finished per day ("YYYY-M-D"), for the activity chart. */
  days: Record<string, number>;
  /** Coding exercises passed, and how many on the first run. */
  solved: number;
  firstTry: number;
  /** Per course: [answers right the first time, answers checked], for the mastery chart. */
  answers: Record<string, [number, number]>;
  /** Best JLPT practice test score per level, in %. */
  /** Best practice-test score (%) by "courseId/level" (the name dates from the JLPT-only tests). */
  jlpt: Record<string, number>;
};

export const initialState = (): ProgressState => ({
  completed: [],
  xp: 0,
  streak: 0,
  lastActiveDay: null,
  doneToday: 0,
  lastCourseId: null,
  bestStreak: 0,
  days: {},
  solved: 0,
  firstTry: 0,
  answers: {},
  jlpt: {},
});

export const dayKey = (t: number, offsetDays = 0) => {
  const d = new Date(t);
  d.setDate(d.getDate() + offsetDays);
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
};

export function finishLesson(s: ProgressState, courseId: string, lessonId: string, xp: number, now: number): ProgressState {
  const today = dayKey(now);
  const sameDay = s.lastActiveDay === today;
  const streak = sameDay ? s.streak : s.lastActiveDay === dayKey(now, -1) ? s.streak + 1 : 1;
  return {
    ...s,
    completed: s.completed.includes(lessonId) ? s.completed : [...s.completed, lessonId],
    xp: s.xp + xp,
    streak,
    bestStreak: Math.max(s.bestStreak, streak),
    days: { ...s.days, [today]: (s.days[today] ?? 0) + 1 },
    lastActiveDay: today,
    doneToday: sameDay ? s.doneToday + 1 : 1,
    lastCourseId: courseId,
  };
}

/** La série tombe à 0 si on a sauté un jour. */
export const currentStreak = (s: ProgressState, now: number) =>
  s.lastActiveDay === dayKey(now) || s.lastActiveDay === dayKey(now, -1) ? s.streak : 0;

export const doneToday = (s: ProgressState, now: number) => (s.lastActiveDay === dayKey(now) ? s.doneToday : 0);

/** Prochaine leçon à faire dans un cours (la première non terminée), ou null si le cours est fini. */
export const nextLessonId = (s: ProgressState, lessonIds: string[]) =>
  lessonIds.find((id) => !s.completed.includes(id)) ?? null;

export const solveExercise = (s: ProgressState, firstTry: boolean): ProgressState =>
  ({ ...s, solved: s.solved + 1, firstTry: s.firstTry + (firstTry ? 1 : 0) });

export function recordAnswer(s: ProgressState, courseId: string, right: boolean): ProgressState {
  const [r, n] = s.answers[courseId] ?? [0, 0];
  return { ...s, answers: { ...s.answers, [courseId]: [r + (right ? 1 : 0), n + 1] } };
}

/** How much of a course is mastered (0–1): the share of lessons done, weighted by first-try accuracy. */
export function mastery(s: ProgressState, courseId: string, lessonIds: string[]) {
  if (!lessonIds.length) return 0;
  const done = lessonIds.filter((id) => s.completed.includes(id)).length / lessonIds.length;
  const [r, n] = s.answers[courseId] ?? [0, 0];
  return done * (n ? r / n : 1);
}

export type SortPref = 'default' | 'name' | 'progress' | 'least';
/** Sorts courses for Home and Stats; `done` is the share of lessons finished (0–1). */
export function sortCourses<T extends { title: string; order: number }>(list: T[], pref: SortPref, done: (c: T) => number) {
  const by: Record<SortPref, (a: T, b: T) => number> = {
    default: (a, b) => a.order - b.order,
    name: (a, b) => a.title.localeCompare(b.title),
    progress: (a, b) => done(b) - done(a) || a.order - b.order,
    least: (a, b) => done(a) - done(b) || a.order - b.order,
  };
  return [...list].sort(by[pref]);
}

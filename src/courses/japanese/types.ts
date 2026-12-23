/** One grammar point of the JLPT lists. In examples, the part the point teaches is wrapped in { }: it becomes the blank in exercises. */
export type GrammarPoint = {
  pattern: string;
  romaji: string;
  meaning: string;
  /** How it attaches: V = verb, N = noun, A-i / A-na = adjectives. */
  form: string;
  /** [Japanese with one {blank}, English]. */
  ex: [string, string][];
  note?: string;
  /** Wrong answers that look plausible (particles…); otherwise distractors come from other points of the level. */
  wrong?: string[];
};

export const g = (pattern: string, romaji: string, meaning: string, form: string, ex: [string, string][], extra: { note?: string; wrong?: string[] } = {}): GrammarPoint =>
  ({ pattern, romaji, meaning, form, ex, ...extra });

import type { GrammarPoint } from '../../lib/types';

export const f = (pattern: string, meaning: string, form: string, ex: [string, string][], extra: { note?: string; wrong?: string[] } = {}): GrammarPoint =>
  ({ pattern, meaning, form, ex, ...extra });

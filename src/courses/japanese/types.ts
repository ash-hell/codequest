import type { GrammarPoint } from '../../lib/types';

export const g = (pattern: string, romaji: string, meaning: string, form: string, ex: [string, string][], extra: { note?: string; wrong?: string[] } = {}): GrammarPoint =>
  ({ pattern, romaji, meaning, form, ex, ...extra });

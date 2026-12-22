import type { CodeStep, Link } from '../../lib/types';

/** Per lesson id: the chapter of the famous course it follows, and the coding exercises added at the end of the lesson. */
export type Practice = Record<string, { source: Link; practice?: CodeStep[] }>;

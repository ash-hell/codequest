// Light / dark theme ("System" by default), accent color, and the neumorphic style:
// background, cards and buttons share one color and are lifted by two soft shadows
// (light at top left, dark at bottom right). Body text contrast >= 4.5:1 (Apple HIG).
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useSyncExternalStore } from 'react';
import { Appearance, useColorScheme } from 'react-native';
import type { SortPref } from './progress-logic';

export type ThemePref = 'system' | 'light' | 'dark';

const light = {
  dark: false,
  bg: '#E9EDF2',
  text: '#1C1C1E',
  secondary: '#555B65',
  tertiary: '#8A909A',
  accent: '#0060DF',
  success: '#1F7A35',
  danger: '#C20012',
  codeBg: '#24272C',
  codeText: '#F2F2F7',
  inlineBg: 'rgba(0,0,0,0.06)',
  inlineText: '#B0174A',
  shadowDark: '#C3C9D2',
  shadowLight: '#FFFFFF',
};
export type Palette = typeof light;

const dark: Palette = {
  dark: true,
  bg: '#1F2226',
  text: '#F2F2F7',
  secondary: '#AEB3BB',
  tertiary: '#7D838C',
  accent: '#4C9EFF',
  success: '#3DD66A',
  danger: '#FF6961',
  codeBg: '#15171A',
  codeText: '#F2F2F7',
  inlineBg: 'rgba(255,255,255,0.08)',
  inlineText: '#FF8FB1',
  shadowDark: '#131518',
  shadowLight: '#2B2F35',
};

/** Raised element. */
export const raised = (p: Palette, d = 6) => ({
  backgroundColor: p.bg,
  boxShadow: `${d}px ${d}px ${2 * d}px ${p.shadowDark}, -${d}px -${d}px ${2 * d}px ${p.shadowLight}`,
});
/** Pressed-in element (field, track, selected option). */
export const inset = (p: Palette, d = 4) => ({
  backgroundColor: p.bg,
  boxShadow: `inset ${d}px ${d}px ${2 * d}px ${p.shadowDark}, inset -${d}px -${d}px ${2 * d}px ${p.shadowLight}`,
});

/** Accent colors to choose from in Settings (Apple system colors, light / dark variants). */
export const ACCENTS = {
  blue: { name: 'Blue', light: '#007AFF', dark: '#0A84FF' },
  indigo: { name: 'Indigo', light: '#5856D6', dark: '#5E5CE6' },
  purple: { name: 'Purple', light: '#AF52DE', dark: '#BF5AF2' },
  pink: { name: 'Pink', light: '#FF2D55', dark: '#FF375F' },
  red: { name: 'Red', light: '#FF3B30', dark: '#FF453A' },
  orange: { name: 'Orange', light: '#FF9500', dark: '#FF9F0A' },
  green: { name: 'Green', light: '#34C759', dark: '#30D158' },
  teal: { name: 'Teal', light: '#30B0C7', dark: '#40C8E0' },
  graphite: { name: 'Graphite', light: '#8E8E93', dark: '#98989D' },
} as const;
export type AccentName = keyof typeof ACCENTS;

export type FuriganaPref = 'never' | 'immature' | 'always';
/** Kanji review options (like Anki's deck options), shared by every deck. */
export type KanjiPrefs = {
  /** Furigana on the question side: never, only on cards that are not mature yet (stability < 21 days), or always. */
  furigana: FuriganaPref;
  /** 'deck' = the deck's own font; 'neutral' = a plain sans-serif Japanese font. */
  font: 'deck' | 'neutral';
  /** Play the answer side's audio when it is revealed. */
  autoplay: boolean;
  /** Also play the question side's audio as soon as the card shows (needs autoplay). */
  autoplayFront: boolean;
  newPerDay: number;
  reviewsPerDay: number;
  /** FSRS desired retention. */
  retention: number;
};
type Settings = { theme: ThemePref; accent: AccentName; kanji: KanjiPrefs; sort: SortPref };
export const KANJI_DEFAULTS: KanjiPrefs = { furigana: 'never', font: 'deck', autoplay: true, autoplayFront: true, newPerDay: 20, reviewsPerDay: 200, retention: 0.9 };
let settings: Settings = { theme: 'system', accent: 'blue', kanji: KANJI_DEFAULTS, sort: 'default' };
const listeners = new Set<() => void>();

function apply(next: Settings) {
  if (next.theme !== settings.theme) {
    // the native keyboard, alerts and pickers follow the same theme
    try { Appearance.setColorScheme(next.theme === 'system' ? 'unspecified' : next.theme); } catch { /* web */ }
  }
  settings = next;
  listeners.forEach((l) => l());
}

export async function loadSettings() {
  try {
    const v = JSON.parse((await AsyncStorage.getItem('settings')) ?? '{}');
    apply({
      theme: ['system', 'light', 'dark'].includes(v.theme) ? v.theme : 'system',
      accent: v.accent in ACCENTS ? v.accent : 'blue',
      kanji: { ...KANJI_DEFAULTS, ...v.kanji },
      sort: ['default', 'name', 'progress', 'least'].includes(v.sort) ? v.sort : 'default',
    });
  } catch { /* invalid settings: keep the defaults */ }
}

export function updateSettings(change: Partial<Settings>) {
  apply({ ...settings, ...change });
  AsyncStorage.setItem('settings', JSON.stringify(settings)).catch(() => {});
}

export const updateKanji = (change: Partial<KanjiPrefs>) => updateSettings({ kanji: { ...settings.kanji, ...change } });
/** Read outside React (the kanji scheduler). */
export const getSettings = () => settings;

export const useSettings = () =>
  useSyncExternalStore((l) => { listeners.add(l); return () => listeners.delete(l); }, () => settings);

const palettes = new Map<string, Palette>();
export function usePalette(): Palette {
  const { theme, accent } = useSettings();
  const system = useColorScheme();
  const isDark = theme === 'system' ? system === 'dark' : theme === 'dark';
  const key = `${isDark}-${accent}`;
  // one object per combination, so themed() caches stay valid
  if (!palettes.has(key)) palettes.set(key, { ...(isDark ? dark : light), accent: ACCENTS[accent][isDark ? 'dark' : 'light'] });
  return palettes.get(key)!;
}

/** Theme-dependent styles, computed once per palette: const useStyles = themed((p) => StyleSheet.create({...})). */
export function themed<T>(make: (p: Palette) => T) {
  const cache = new Map<Palette, T>();
  return () => {
    const p = usePalette();
    if (!cache.has(p)) cache.set(p, make(p));
    return cache.get(p)!;
  };
}

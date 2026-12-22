import AsyncStorage from '@react-native-async-storage/async-storage';
import { useSyncExternalStore } from 'react';
import { initialState, type ProgressState } from './progress-logic';

const KEY = 'progress-v1';
let state = initialState();
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());
const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => { listeners.delete(l); };
};

export async function loadProgress() {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    if (raw) state = { ...initialState(), ...JSON.parse(raw) };
    emit();
  } catch (e) {
    console.warn('Unreadable progress', e);
  }
}

export function updateProgress(fn: (s: ProgressState, now: number) => ProgressState) {
  state = fn(state, Date.now());
  emit();
  AsyncStorage.setItem(KEY, JSON.stringify(state)).catch((e) => console.warn('Could not save progress', e));
}

export const useProgress = () => useSyncExternalStore(subscribe, () => state);

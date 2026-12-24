// Courses on the device: downloaded modules (see modules.ts) and courses imported as JSON.
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useMemo, useSyncExternalStore } from 'react';
import { lessonsOf, type Course } from './types';

const KEY = 'courses-v1';
// one storage entry per module: Android refuses entries over 2 MB
const moduleKey = (id: string) => `module:${id}`;
type State = { custom: Course[]; modules: Course[]; loaded: boolean };
let state: State = { custom: [], modules: [], loaded: false };
const listeners = new Set<() => void>();
const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => { listeners.delete(l); };
};

function set(next: State) {
  state = next;
  listeners.forEach((l) => l());
  const index = { custom: state.custom, modules: state.modules.map((m) => m.id) };
  AsyncStorage.setItem(KEY, JSON.stringify(index)).catch((e) => console.warn('Could not save courses', e));
}

export async function loadCourses() {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    const v = raw ? JSON.parse(raw) : {};
    const ids: string[] = Array.isArray(v.modules) ? v.modules : [];
    const modules = (await AsyncStorage.multiGet(ids.map(moduleKey)))
      .flatMap(([, json]) => (json ? [JSON.parse(json) as Course] : []));
    state = { custom: Array.isArray(v.custom) ? v.custom : [], modules, loaded: true };
  } catch (e) {
    console.warn('Unreadable courses', e);
    state = { ...state, loaded: true };
  }
  listeners.forEach((l) => l());
}

export const moduleIds = () => state.modules.map((m) => m.id);
export const isModule = (id: string) => state.modules.some((m) => m.id === id);

/** Saves a downloaded module (new or updated). Progress is kept: it is stored by lesson id. */
export async function installModule(course: Course) {
  await AsyncStorage.setItem(moduleKey(course.id), JSON.stringify(course));
  set({ ...state, modules: [...state.modules.filter((m) => m.id !== course.id), course] });
}

export async function removeModule(id: string) {
  set({ ...state, modules: state.modules.filter((m) => m.id !== id) });
  await AsyncStorage.removeItem(moduleKey(id));
}

/** Adds an imported course, or replaces the custom course with the same id. */
export function saveCourse(course: Course) {
  const others = state.custom.filter((c) => c.id !== course.id);
  set({ ...state, custom: [...others, course] });
}

export const deleteCourse = (id: string) => set({ ...state, custom: state.custom.filter((c) => c.id !== id) });

export const useCourseState = () => useSyncExternalStore(subscribe, () => state);

/** Every course on the device: modules (in their catalog order), then imported ones. */
export function useCourses() {
  const s = useCourseState();
  return useMemo(() => [...[...s.modules].sort((a, b) => a.order - b.order), ...s.custom], [s]);
}

export function findLessonIn(courses: Course[], lessonId: string) {
  for (const course of courses) {
    const lesson = lessonsOf(course).find((l) => l.id === lessonId);
    if (lesson) return { course, lesson };
  }
  return null;
}

export function useLesson(lessonId: string) {
  return findLessonIn(useCourses(), lessonId);
}

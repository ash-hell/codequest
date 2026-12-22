// Courses managed in the app: imported courses (saved on the device) and built-in courses the user hid.
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useMemo, useSyncExternalStore } from 'react';
import { builtInCourses, lessonsOf } from './courses';
import type { Course } from './types';

const KEY = 'courses-v1';
type State = { custom: Course[]; hidden: string[] };
let state: State = { custom: [], hidden: [] };
const listeners = new Set<() => void>();
const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => { listeners.delete(l); };
};

function set(next: State) {
  state = next;
  listeners.forEach((l) => l());
  AsyncStorage.setItem(KEY, JSON.stringify(state)).catch((e) => console.warn('Could not save courses', e));
}

export async function loadCourses() {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    if (raw) {
      const v = JSON.parse(raw);
      state = { custom: Array.isArray(v.custom) ? v.custom : [], hidden: Array.isArray(v.hidden) ? v.hidden : [] };
      listeners.forEach((l) => l());
    }
  } catch (e) {
    console.warn('Unreadable courses', e);
  }
}

export const builtInIds = builtInCourses.map((c) => c.id);
export const isBuiltIn = (id: string) => builtInIds.includes(id);

/** Adds an imported course, or replaces the custom course with the same id. */
export function saveCourse(course: Course) {
  const others = state.custom.filter((c) => c.id !== course.id);
  set({ ...state, custom: [...others, course] });
}

export const deleteCourse = (id: string) => set({ ...state, custom: state.custom.filter((c) => c.id !== id) });

export function setHidden(id: string, hidden: boolean) {
  set({ ...state, hidden: hidden ? [...new Set([...state.hidden, id])] : state.hidden.filter((h) => h !== id) });
}

export const useCourseState = () => useSyncExternalStore(subscribe, () => state);

/** Every course (built-in first, then imported), with its visibility. */
export function useAllCourses() {
  const s = useCourseState();
  return useMemo(
    () => [...builtInCourses, ...s.custom].map((course) => ({ course, hidden: s.hidden.includes(course.id) })),
    [s],
  );
}

/** The courses shown in Learn and in the Library. */
export function useCourses() {
  const all = useAllCourses();
  return useMemo(() => all.filter((c) => !c.hidden).map((c) => c.course), [all]);
}

export function findLessonIn(courses: Course[], lessonId: string) {
  for (const course of courses) {
    const lesson = lessonsOf(course).find((l) => l.id === lessonId);
    if (lesson) return { course, lesson };
  }
  return null;
}

/** Finds a lesson among all courses, hidden ones included (a lesson opened from a link still works). */
export function useLesson(lessonId: string) {
  const all = useAllCourses();
  return findLessonIn(all.map((c) => c.course), lessonId);
}

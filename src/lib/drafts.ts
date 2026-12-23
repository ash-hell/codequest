// Lesson in progress, saved after every step and every code edit, so a lesson survives the app being paused or closed.
import AsyncStorage from '@react-native-async-storage/async-storage';

export type LessonDraft = {
  position: number;
  /** Missed exercises that come back at the end, as indexes in the lesson's steps. */
  extra: number[];
  mistakes: number;
  /** Code typed in the editor, per position in the lesson. */
  code: Record<string, string>;
};

const key = (lessonId: string) => `lesson-draft:${lessonId}`;

export async function readDraft(lessonId: string): Promise<LessonDraft | null> {
  try {
    const raw = await AsyncStorage.getItem(key(lessonId));
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null; // unreadable draft: start the lesson again
  }
}

export const saveDraft = (lessonId: string, d: LessonDraft) =>
  AsyncStorage.setItem(key(lessonId), JSON.stringify(d)).catch((e) => console.warn('Could not save the lesson', e));

export const clearDraft = (lessonId: string) => AsyncStorage.removeItem(key(lessonId)).catch(() => {});

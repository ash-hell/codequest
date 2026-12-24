// Course cards with their progress, sorted by the shared sort setting (Code, Languages and Other tabs).
import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { BigButton, Icon, ProgressBar, safeIcon, SortBar } from './ui';
import { lessonsOf } from '../lib/types';
import { sortCourses } from '../lib/progress-logic';
import { useProgress } from '../lib/progress';
import { raised, themed, usePalette, useSettings } from '../lib/theme';
import type { Course } from '../lib/types';

const useStyles = themed((p) => StyleSheet.create({
  card: { ...raised(p), flexDirection: 'row', alignItems: 'center', gap: 16, padding: 16, borderRadius: 22 },
  badge: { ...raised(p, 4), width: 52, height: 52, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 17, fontWeight: '600', color: p.text },
  tagline: { fontSize: 13, color: p.secondary, lineHeight: 18 },
  caption: { fontSize: 12, color: p.secondary },
  empty: { color: p.secondary, fontSize: 15, lineHeight: 21 },
}));

/** No course yet: courses are downloaded separately from the app. */
export function EmptyCourses() {
  const p = usePalette();
  const s = useStyles();
  return (
    <>
      <Text style={s.empty}>No course here yet. Courses are downloaded separately: pick the ones you want.</Text>
      <BigButton title="Get courses" color={p.accent} onPress={() => router.push('/courses')} />
    </>
  );
}

export function CourseCards({ courses }: { courses: Course[] }) {
  const pr = useProgress();
  const p = usePalette();
  const s = useStyles();
  const { sort } = useSettings();
  const share = (c: Course) => {
    const ids = lessonsOf(c).map((l) => l.id);
    return ids.length ? ids.filter((id) => pr.completed.includes(id)).length / ids.length : 0;
  };
  if (!courses.length) return <EmptyCourses />;
  return (
    <>
      {courses.length > 1 && <SortBar />}
      {sortCourses(courses, sort, share).map((course) => {
        const lessons = lessonsOf(course);
        const done = lessons.filter((l) => pr.completed.includes(l.id)).length;
        return (
          <Pressable
            key={course.id}
            accessibilityRole="button"
            accessibilityLabel={`${course.title}, ${done} of ${lessons.length} lessons`}
            onPress={() => router.push({ pathname: '/course/[id]', params: { id: course.id } })}
            style={({ pressed }) => [s.card, pressed && { opacity: 0.8 }]}
          >
            <View style={s.badge}>
              <Icon name={safeIcon(course.icon)} size={26} color={course.color} />
            </View>
            <View style={{ flex: 1, gap: 4 }}>
              <Text style={s.title}>{course.title}</Text>
              <Text style={s.tagline} numberOfLines={2}>{course.tagline}</Text>
              <View style={{ marginTop: 6 }}><ProgressBar value={done / lessons.length} color={p.accent} /></View>
              <Text style={s.caption}>{done}/{lessons.length} lessons</Text>
            </View>
            <Icon name="chevron-forward" size={18} color={p.tertiary} />
          </Pressable>
        );
      })}
    </>
  );
}

import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { BigButton, Card, Icon, ProgressBar, safeIcon, SortBar } from '../../components/ui';
import { findLessonIn, useCourses } from '../../lib/course-store';
import { lessonsOf } from '../../lib/courses';
import { currentStreak, DAILY_GOAL, doneToday, nextLessonId, sortCourses } from '../../lib/progress-logic';
import { useProgress } from '../../lib/progress';
import { raised, themed, usePalette, useSettings } from '../../lib/theme';

const useStyles = themed((p) => StyleSheet.create({
  kicker: { fontSize: 13, fontWeight: '600', color: p.secondary, textTransform: 'uppercase' },
  lesson: { fontSize: 22, fontWeight: '700', color: p.text },
  course: { fontSize: 15, color: p.secondary },
  row: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  meta: { fontSize: 15, color: p.secondary },
  section: { fontSize: 22, fontWeight: '700', color: p.text, marginTop: 12 },
  card: { ...raised(p), flexDirection: 'row', alignItems: 'center', gap: 16, padding: 16, borderRadius: 22 },
  badge: { ...raised(p, 4), width: 52, height: 52, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 17, fontWeight: '600', color: p.text },
  tagline: { fontSize: 13, color: p.secondary, lineHeight: 18 },
  caption: { fontSize: 12, color: p.secondary },
}));

export default function Home() {
  const pr = useProgress();
  const courses = useCourses();
  const p = usePalette();
  const s = useStyles();
  const [now] = useState(Date.now); // read once per mount: render stays pure
  // Today's lesson: next lesson of the last course followed, otherwise the first unfinished course
  const ordered = [...courses].sort((a, b) => Number(b.id === pr.lastCourseId) - Number(a.id === pr.lastCourseId));
  const todayId = ordered.map((c) => nextLessonId(pr, lessonsOf(c).map((l) => l.id))).find(Boolean) ?? null;
  const today = todayId ? findLessonIn(courses, todayId) : null;
  const goalDone = doneToday(pr, now) >= DAILY_GOAL;
  const { sort } = useSettings();
  const share = (c: (typeof courses)[number]) => {
    const ids = lessonsOf(c).map((l) => l.id);
    return ids.length ? ids.filter((id) => pr.completed.includes(id)).length / ids.length : 0;
  };

  return (
    <ScrollView contentContainerStyle={{ padding: 20, gap: 18 }}>
      <Card style={{ gap: 10 }}>
        <View style={s.row}>
          <Icon name={goalDone ? 'checkmark-circle' : 'ellipse-outline'} size={18} color={goalDone ? p.success : p.secondary} />
          <Text style={s.kicker}>{goalDone ? 'Daily goal reached' : 'Daily goal · 1 lesson'}</Text>
        </View>
        {today ? (
          <>
            <Text style={s.lesson}>{today.lesson.title}</Text>
            <Text style={s.course}>{today.course.title}</Text>
            <View style={[s.row, { marginBottom: 6 }]}>
              <Icon name="flame" size={16} color="#FF9500" />
              <Text style={s.meta}>{currentStreak(pr, now)}-day streak</Text>
            </View>
            <BigButton
              title={goalDone ? 'One more lesson' : "Start today's lesson"}
              color={p.accent}
              onPress={() => router.push({ pathname: '/lesson/[id]', params: { id: today.lesson.id } })}
            />
          </>
        ) : (
          <Text style={s.lesson}>Every course is complete. Well done!</Text>
        )}
      </Card>

      <Text style={s.section}>Courses</Text>
      <SortBar />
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
    </ScrollView>
  );
}

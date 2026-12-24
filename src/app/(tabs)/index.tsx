import { router } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { CourseCards } from '../../components/CourseCards';
import { BigButton, Card, Icon } from '../../components/ui';
import { findLessonIn, useCourses } from '../../lib/course-store';
import { lessonsOf } from '../../lib/types';
import { currentStreak, DAILY_GOAL, doneToday, nextLessonId } from '../../lib/progress-logic';
import { useProgress } from '../../lib/progress';
import { themed, usePalette } from '../../lib/theme';

const useStyles = themed((p) => StyleSheet.create({
  kicker: { fontSize: 13, fontWeight: '600', color: p.secondary, textTransform: 'uppercase' },
  lesson: { fontSize: 22, fontWeight: '700', color: p.text },
  course: { fontSize: 15, color: p.secondary },
  row: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  meta: { fontSize: 15, color: p.secondary },
  section: { fontSize: 22, fontWeight: '700', color: p.text, marginTop: 12 },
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

  return (
    <ScrollView contentInsetAdjustmentBehavior="automatic" contentContainerStyle={{ padding: 20, gap: 18 }}>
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
        ) : courses.length ? (
          <Text style={s.lesson}>Every course is complete. Well done!</Text>
        ) : (
          <Text style={s.lesson}>Download a course to start.</Text>
        )}
      </Card>

      <Text style={s.section}>Courses</Text>
      <CourseCards courses={courses.filter((c) => (c.category ?? 'code') === 'code')} />
    </ScrollView>
  );
}

// One course: Exercises (the lesson path) and Library (cheat sheets, reading cards and worked solutions, readable any time).
import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Segment } from '../../components/KanjiOptions';
import { Card, Icon } from '../../components/ui';
import { isModule, useCourses } from '../../lib/course-store';
import { lessonsOf, type Course } from '../../lib/types';
import { nextLessonId } from '../../lib/progress-logic';
import { useProgress } from '../../lib/progress';
import { raised, themed, usePalette } from '../../lib/theme';

const ZIGZAG = [0, 56, 0, -56];

const useStyles = themed((p) => StyleSheet.create({
  based: { fontSize: 13, color: p.secondary, textAlign: 'center', lineHeight: 18 },
  unit: { fontSize: 13, fontWeight: '600', color: p.secondary, textTransform: 'uppercase', textAlign: 'center' },
  node: { alignItems: 'center', gap: 8 },
  circle: { ...raised(p), width: 72, height: 72, borderRadius: 36, alignItems: 'center', justifyContent: 'center' },
  label: { fontSize: 15, color: p.text, maxWidth: 220, textAlign: 'center' },
  resTitle: { fontSize: 17, fontWeight: '600', color: p.text },
  link: { fontSize: 15, paddingVertical: 8 },
  title: { fontSize: 20, fontWeight: '700', color: p.text },
  group: { fontSize: 13, fontWeight: '600', color: p.secondary, textTransform: 'uppercase', marginTop: 10 },
  row: { flexDirection: 'row', alignItems: 'center', minHeight: 44, borderBottomWidth: StyleSheet.hairlineWidth, borderColor: p.shadowDark },
  item: { flex: 1, fontSize: 17, color: p.text },
  intent: { fontSize: 13, color: p.secondary },
}));

function Row({ title, sub, onPress }: { title: string; sub?: string; onPress: () => void }) {
  const p = usePalette();
  const s = useStyles();
  return (
    <Pressable onPress={onPress} accessibilityRole="button" style={s.row}>
      <View style={{ flex: 1, paddingVertical: 8 }}>
        <Text style={s.item}>{title}</Text>
        {sub && <Text style={s.intent} numberOfLines={1}>{sub}</Text>}
      </View>
      <Icon name="chevron-forward" size={18} color={p.tertiary} />
    </Pressable>
  );
}

function Library({ course }: { course: Course }) {
  const p = usePalette();
  const s = useStyles();
  const sheets = course.sheets ?? [];
  return (
    <>
      {sheets.length > 0 && (
        <Card style={{ gap: 6 }}>
          <Text style={s.title}>Cheat sheets</Text>
          {[...new Set(sheets.map((x) => x.family))].map((family) => (
            <View key={family}>
              <Text style={s.group}>{family}</Text>
              {sheets.filter((x) => x.family === family).map((sheet) => (
                <Row key={sheet.id} title={sheet.title} sub={sheet.intent}
                  onPress={() => router.push({ pathname: '/sheet/[id]', params: { id: sheet.id } })} />
              ))}
            </View>
          ))}
        </Card>
      )}
      <Card style={{ gap: 6 }}>
        <Text style={s.title}>Lessons</Text>
        {course.units.map((unit) => (
          <View key={unit.id}>
            <Text style={s.group}>{unit.title}</Text>
            {unit.lessons.map((lesson) => (
              <Row key={lesson.id} title={lesson.title}
                onPress={() => router.push({ pathname: '/read/[id]', params: { id: lesson.id } })} />
            ))}
          </View>
        ))}
      </Card>
      {course.resources.length > 0 && <Card style={{ gap: 4 }}>
        <Text style={s.resTitle}>Go further</Text>
        {course.resources.map((r) => (
          <Pressable key={r.url} onPress={() => Linking.openURL(r.url)} accessibilityRole="link">
            <Text style={[s.link, { color: p.accent }]}>{r.title}</Text>
          </Pressable>
        ))}
      </Card>}
    </>
  );
}

export default function CourseScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const pr = useProgress();
  const p = usePalette();
  const s = useStyles();
  const [tab, setTab] = useState<'exercises' | 'library'>('exercises');
  const course = useCourses().find((c) => c.id === id);
  if (!course) return <Text style={{ padding: 20, color: p.text }}>Course not found</Text>;
  // every lesson is open; the suggested next one is highlighted
  const next = nextLessonId(pr, lessonsOf(course).map((l) => l.id));

  return (
    <ScrollView contentInsetAdjustmentBehavior="automatic" contentContainerStyle={{ padding: 20, gap: 28 }}>
      <Stack.Screen options={{ title: course.title }} />
      {course.basedOn && (
        <Pressable onPress={() => Linking.openURL(course.basedOn!.url)} accessibilityRole="link">
          <Text style={s.based}>Follows <Text style={{ color: p.accent }}>{course.basedOn.title}</Text></Text>
        </Pressable>
      )}
      <Segment label="" value={tab} onChange={setTab}
        options={[{ value: 'exercises', label: 'Exercises' }, { value: 'library', label: 'Library' }]} />
      {tab === 'library' ? <Library course={course} /> : <>
      {course.units.map((unit) => (
        <View key={unit.id} style={{ gap: 26 }}>
          <Text style={s.unit}>{unit.title}</Text>
          {unit.lessons.map((lesson, i) => {
            const done = pr.completed.includes(lesson.id);
            const isNext = lesson.id === next;
            return (
              <Pressable
                key={lesson.id}
                accessibilityRole="button"
                accessibilityLabel={`${lesson.title}, ${done ? 'completed' : isNext ? 'next lesson' : 'not started'}`}
                onPress={() => router.push({ pathname: '/lesson/[id]', params: { id: lesson.id } })}
                style={[s.node, { transform: [{ translateX: ZIGZAG[i % 4] }] }]}
              >
                <View style={[s.circle, done && { backgroundColor: p.accent }, isNext && { borderWidth: 3, borderColor: p.accent }]}>
                  <Icon name={done ? 'checkmark' : isNext ? 'play' : 'ellipse-outline'} size={28} color={done ? 'white' : isNext ? p.accent : p.tertiary} />
                </View>
                <Text style={[s.label, isNext && { fontWeight: '600' }]}>{lesson.title}</Text>
              </Pressable>
            );
          })}
        </View>
      ))}
      {!isModule(course.id) && (
        <Pressable onPress={() => router.push({ pathname: '/courses/[id]', params: { id: course.id } })} accessibilityRole="button">
          <Text style={[s.link, { color: p.accent, textAlign: 'center' }]}>Edit this course</Text>
        </Pressable>
      )}
      </>}
    </ScrollView>
  );
}

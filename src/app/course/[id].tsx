import { router, Stack, useLocalSearchParams } from 'expo-router';
import { Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Card, Icon } from '../../components/ui';
import { isModule, useCourses } from '../../lib/course-store';
import { lessonsOf } from '../../lib/types';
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
}));

export default function CourseScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const pr = useProgress();
  const p = usePalette();
  const s = useStyles();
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
      {course.resources.length > 0 && <Card style={{ gap: 4 }}>
        <Text style={s.resTitle}>Go further</Text>
        {course.resources.map((r) => (
          <Pressable key={r.url} onPress={() => Linking.openURL(r.url)} accessibilityRole="link">
            <Text style={[s.link, { color: p.accent }]}>{r.title}</Text>
          </Pressable>
        ))}
      </Card>}
    </ScrollView>
  );
}

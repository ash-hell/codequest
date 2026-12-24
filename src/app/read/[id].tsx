// Reading view of a lesson: its cards and the worked solutions of its coding exercises.
import { router, Stack, useLocalSearchParams } from 'expo-router';
import { Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Figure } from '../../components/Figure';
import { BigButton, Card, CodeBlock, RichText } from '../../components/ui';
import { useLesson } from '../../lib/course-store';
import { themed, usePalette } from '../../lib/theme';

const useStyles = themed((p) => StyleSheet.create({
  title: { fontSize: 22, fontWeight: '700', color: p.text },
  kicker: { fontSize: 13, fontWeight: '600', letterSpacing: 0.5 },
  note: { fontSize: 15, color: p.secondary, lineHeight: 21 },
  source: { fontSize: 15, color: p.accent },
}));

export default function ReadLesson() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const p = usePalette();
  const s = useStyles();
  const found = useLesson(id);
  if (!found) return <Text style={{ padding: 20, color: p.text }}>Lesson not found</Text>;
  const { lesson } = found;
  return (
    <ScrollView contentInsetAdjustmentBehavior="automatic" contentContainerStyle={{ padding: 20, gap: 24 }}>
      <Stack.Screen options={{ title: lesson.title }} />
      {lesson.steps.map((step, i) =>
        step.type === 'learn' ? (
          <View key={i} style={{ gap: 12 }}>
            <Text style={s.title}>{step.title}</Text>
            {step.figure && <Figure id={step.figure} />}
            <RichText text={step.text} />
            {step.code && <CodeBlock code={step.code} />}
          </View>
        ) : step.type === 'code' ? (
          <Card key={i} style={{ gap: 12 }}>
            <Text style={[s.kicker, { color: p.accent }]}>EXERCISE · SOLUTION</Text>
            <RichText text={step.prompt} />
            <CodeBlock code={step.solution} />
            <Text style={s.note}>{step.explanation}</Text>
          </Card>
        ) : null)}
      {lesson.source && (
        <Pressable onPress={() => Linking.openURL(lesson.source!.url)} accessibilityRole="link">
          <Text style={s.source}>Original chapter: {lesson.source.title}</Text>
        </Pressable>
      )}
      <BigButton title="Start this lesson" color={p.accent} onPress={() => router.push({ pathname: '/lesson/[id]', params: { id: lesson.id } })} />
    </ScrollView>
  );
}

// A design pattern / clean code recap sheet, opened from its course’s Library tab.
import { Stack, useLocalSearchParams } from 'expo-router';
import { Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Card, CodeBlock, RichText } from '../../components/ui';
import { useCourses } from '../../lib/course-store';
import { themed, usePalette } from '../../lib/theme';

const useStyles = themed((p) => StyleSheet.create({
  family: { fontSize: 13, fontWeight: '600', letterSpacing: 0.5, color: p.accent, textTransform: 'uppercase' },
  title: { fontSize: 28, fontWeight: '700', color: p.text },
  intent: { fontSize: 19, lineHeight: 26, color: p.text },
  label: { fontSize: 13, fontWeight: '600', color: p.secondary, textTransform: 'uppercase' },
  link: { fontSize: 15, color: p.accent },
}));

export default function SheetScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const p = usePalette();
  const s = useStyles();
  const sheet = useCourses().flatMap((c) => c.sheets ?? []).find((x) => x.id === id);
  if (!sheet) return <Text style={{ padding: 20, color: p.text }}>Sheet not found</Text>;
  return (
    <ScrollView contentInsetAdjustmentBehavior="automatic" contentContainerStyle={{ padding: 20, gap: 18 }}>
      <Stack.Screen options={{ title: sheet.title }} />
      <View style={{ gap: 6 }}>
        <Text style={s.family}>{sheet.family}</Text>
        <Text style={s.title}>{sheet.title}</Text>
        <Text style={s.intent}>{sheet.intent}</Text>
      </View>
      <Card style={{ gap: 8 }}>
        <Text style={s.label}>When to use it</Text>
        <RichText text={sheet.when} />
      </Card>
      <CodeBlock code={sheet.code} />
      <Card style={{ gap: 8 }}>
        <Text style={s.label}>Watch out</Text>
        <RichText text={sheet.watch} />
      </Card>
      <Pressable onPress={() => Linking.openURL(sheet.url)} accessibilityRole="link">
        <Text style={s.link}>Read more</Text>
      </Pressable>
    </ScrollView>
  );
}

// One language: its courses (Lessons) and its practice (Exercises: Anki decks, JLPT tests for Japanese).
import { Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { ScrollView } from 'react-native';
import { CourseCards } from '../../components/CourseCards';
import { DeckList } from '../../components/DeckList';
import { Segment } from '../../components/KanjiOptions';
import { useCourses } from '../../lib/course-store';

export default function LanguageScreen() {
  const { name } = useLocalSearchParams<{ name: string }>();
  const [tab, setTab] = useState<'lessons' | 'exercises'>('lessons');
  const courses = useCourses().filter((c) => c.category === 'language' && c.language === name);
  return (
    <ScrollView contentInsetAdjustmentBehavior="automatic" contentContainerStyle={{ padding: 20, gap: 18 }}>
      <Stack.Screen options={{ title: name }} />
      <Segment label="" value={tab} onChange={setTab}
        options={[{ value: 'lessons', label: 'Lessons' }, { value: 'exercises', label: 'Exercises' }]} />
      {tab === 'lessons' ? <CourseCards courses={courses} /> : <DeckList lang={name} />}
    </ScrollView>
  );
}

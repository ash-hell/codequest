import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { StatsBar } from '../components/ui';
import { loadProgress } from '../lib/progress';
import { loadCourses } from '../lib/course-store';
import { loadSettings, usePalette } from '../lib/theme';

export default function Layout() {
  const p = usePalette();
  useEffect(() => { loadProgress(); loadSettings(); loadCourses(); }, []);
  const base = p.dark ? DarkTheme : DefaultTheme;
  const theme = {
    ...base,
    colors: { ...base.colors, primary: p.accent, background: p.bg, card: p.bg, text: p.text, border: 'transparent' },
  };
  return (
    <ThemeProvider value={theme}>
      <StatusBar style={p.dark ? 'light' : 'dark'} />
      <Stack screenOptions={{ headerBackTitle: 'Back', headerShadowVisible: false, contentStyle: { backgroundColor: p.bg } }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="course/[id]" options={{ headerRight: () => <StatsBar /> }} />
        <Stack.Screen name="read/[id]" options={{ title: '' }} />
        <Stack.Screen name="library" options={{ title: 'Library' }} />
        <Stack.Screen name="language/[name]" options={{ title: '' }} />
        <Stack.Screen name="sheet/[id]" options={{ title: '' }} />
        <Stack.Screen name="courses/index" options={{ title: 'Courses' }} />
        <Stack.Screen name="courses/import" options={{ title: 'Import a course' }} />
        <Stack.Screen name="courses/[id]" options={{ title: 'Edit course' }} />
        <Stack.Screen name="lesson/[id]" options={{ presentation: 'fullScreenModal', headerShown: false }} />
        <Stack.Screen name="review/[deckId]" options={{ presentation: 'fullScreenModal', headerShown: false }} />
        <Stack.Screen name="test/[course]" options={{ presentation: 'fullScreenModal', headerShown: false }} />
      </Stack>
    </ThemeProvider>
  );
}

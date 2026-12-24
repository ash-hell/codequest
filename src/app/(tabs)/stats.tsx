// Learning stats: streaks and activity, where you are in each course, coding exercises, kanji known.
import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Radar } from '../../components/Radar';
import { Card, Icon, ProgressBar, safeIcon, SortBar, type IconName } from '../../components/ui';
import { kanjiStats, type KanjiStats } from '../../kanji/store';
import { useCourses } from '../../lib/course-store';
import { lessonsOf } from '../../lib/types';
import { currentStreak, dayKey, mastery, nextLessonId, sortCourses } from '../../lib/progress-logic';
import { useProgress } from '../../lib/progress';
import { inset, raised, themed, usePalette, useSettings } from '../../lib/theme';

const WEEKS = 15;

const useStyles = themed((p) => StyleSheet.create({
  section: { fontSize: 22, fontWeight: '700', color: p.text, marginTop: 8 },
  tiles: { flexDirection: 'row', flexWrap: 'wrap', gap: 14 },
  tile: { ...raised(p), flexGrow: 1, flexBasis: '40%', gap: 4, padding: 16, borderRadius: 20 },
  value: { fontSize: 28, fontWeight: '700', color: p.text, fontVariant: ['tabular-nums'] },
  label: { fontSize: 13, color: p.secondary },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  title: { fontSize: 17, fontWeight: '600', color: p.text },
  caption: { fontSize: 13, color: p.secondary },
  grid: { ...inset(p), flexDirection: 'row', gap: 3, padding: 10, borderRadius: 14, alignSelf: 'flex-start' },
  cell: { width: 14, height: 14, borderRadius: 3 },
  empty: { fontSize: 15, color: p.secondary, lineHeight: 21 },
}));

function Tile({ icon, color, value, label }: { icon: IconName; color: string; value: string | number; label: string }) {
  const s = useStyles();
  return (
    <View style={s.tile} accessible accessibilityLabel={`${label}: ${value}`}>
      <Icon name={icon} size={20} color={color} />
      <Text style={s.value}>{value}</Text>
      <Text style={s.label}>{label}</Text>
    </View>
  );
}

export default function Stats() {
  const pr = useProgress();
  const courses = useCourses();
  const p = usePalette();
  const s = useStyles();
  const [now] = useState(Date.now); // read once per mount: render stays pure
  const [kanji, setKanji] = useState<KanjiStats | null>(null);
  useFocusEffect(useCallback(() => {
    kanjiStats().then(setKanji, () => setKanji(null)); // no SQLite (some browsers): the section says so
  }, []));

  const all = courses.flatMap(lessonsOf);
  const done = all.filter((l) => pr.completed.includes(l.id));
  const codeDone = done.reduce((n, l) => n + l.steps.filter((x) => x.type === 'code').length, 0);
  const codeTotal = all.reduce((n, l) => n + l.steps.filter((x) => x.type === 'code').length, 0);
  const streak = currentStreak(pr, now);
  const activeDays = Object.keys(pr.days).length;
  const { sort } = useSettings();
  const doneOf = (c: (typeof courses)[number]) => lessonsOf(c).filter((l) => pr.completed.includes(l.id)).length;
  const share = (c: (typeof courses)[number]) => doneOf(c) / Math.max(1, lessonsOf(c).length);
  // worked: lessons finished, relative to the most worked course; mastered: share done × first-try accuracy
  const mostDone = Math.max(1, ...courses.map(doneOf));
  const worked = courses.map((c) => doneOf(c) / mostDone);
  const mastered = courses.map((c) => mastery(pr, c.id, lessonsOf(c).map((l) => l.id)));
  const accent2 = '#FF9500';

  // activity grid: one column per week, oldest first, today in the last column
  const today = new Date(now).getDay(); // 0 = Sunday
  const weeks = Array.from({ length: WEEKS }, (_, w) =>
    Array.from({ length: 7 }, (_, d) => {
      const offset = (w - WEEKS + 1) * 7 + d - today;
      return offset > 0 ? null : pr.days[dayKey(now, offset)] ?? 0;
    }));

  return (
    <ScrollView contentInsetAdjustmentBehavior="automatic" contentContainerStyle={{ padding: 20, gap: 16 }}>
      <View style={s.tiles}>
        <Tile icon="flame" color="#FF9500" value={streak} label={`Day streak · best ${Math.max(pr.bestStreak, streak)}`} />
        <Tile icon="star" color="#FFB800" value={pr.xp} label="XP" />
        <Tile icon="checkmark-done" color={p.success} value={`${done.length}/${all.length}`} label="Lessons done" />
        <Tile
          icon="code-slash"
          color={p.accent}
          value={pr.solved}
          label={pr.solved ? `Code exercises · ${Math.round((pr.firstTry / pr.solved) * 100)}% first run` : 'Code exercises solved'}
        />
      </View>

      <Text style={s.section}>Activity</Text>
      <Card style={{ gap: 10 }}>
        <View style={s.grid} accessible accessibilityLabel={`${activeDays} active days`}>
          {weeks.map((week, w) => (
            <View key={w} style={{ gap: 3 }}>
              {week.map((n, d) => (
                <View
                  key={d}
                  style={[s.cell, n === null ? { opacity: 0 } : { backgroundColor: p.accent, opacity: n ? Math.min(1, 0.35 + n * 0.25) : 0.08 }]}
                />
              ))}
            </View>
          ))}
        </View>
        <Text style={s.caption}>
          {activeDays} active day{activeDays === 1 ? '' : 's'} · {codeDone}/{codeTotal} coding exercises in finished lessons
        </Text>
      </Card>

      <Text style={s.section}>Strengths</Text>
      <Card style={{ gap: 10 }}>
        {courses.length >= 3 ? (
          <Radar axes={courses.map((c) => c.title)} palette={p}
            series={[{ label: 'Most worked', color: p.accent, values: worked }, { label: 'Mastered', color: accent2, values: mastered }]} />
        ) : <Text style={s.empty}>Show at least three courses to draw the chart.</Text>}
        <View style={[s.row, { flexWrap: 'wrap' }]}>
          <View style={[s.cell, { backgroundColor: p.accent }]} /><Text style={s.caption}>Most worked (lessons done)</Text>
          <View style={[s.cell, { backgroundColor: accent2 }]} /><Text style={s.caption}>Mastered (done × first-try accuracy)</Text>
        </View>
      </Card>

      <Text style={s.section}>Courses</Text>
      <SortBar />
      {sortCourses(courses, sort, share).map((course) => {
        const lessons = lessonsOf(course);
        const n = lessons.filter((l) => pr.completed.includes(l.id)).length;
        const nextId = nextLessonId(pr, lessons.map((l) => l.id));
        const unit = course.units.find((u) => u.lessons.some((l) => l.id === nextId));
        const next = lessons.find((l) => l.id === nextId);
        return (
          <Pressable
            key={course.id}
            onPress={() => router.push({ pathname: '/course/[id]', params: { id: course.id } })}
            accessibilityRole="button"
            style={({ pressed }) => [pressed && { opacity: 0.8 }]}
          >
            <Card style={{ gap: 8 }}>
              <View style={s.row}>
                <Icon name={safeIcon(course.icon)} size={22} color={course.color} />
                <Text style={[s.title, { flex: 1 }]}>{course.title}</Text>
                <Text style={s.caption}>{Math.round((n / lessons.length) * 100)}%</Text>
              </View>
              <ProgressBar value={n / lessons.length} color={course.color} />
              <Text style={s.caption}>
                {next ? `${n ? 'You are at' : 'Start with'} ${unit?.title} · ${next.title}` : 'Course complete'}
              </Text>
            </Card>
          </Pressable>
        );
      })}

      <Text style={s.section}>Kanji</Text>
      {kanji && kanji.notes > 0 ? (
        <View style={s.tiles}>
          <Tile icon="school" color={p.success} value={kanji.known} label={`Known · of ${kanji.notes}`} />
          <Tile icon="ribbon" color="#AF52DE" value={kanji.mature} label="Mature (21+ days)" />
          <Tile icon="sync" color={p.danger} value={kanji.learning} label="Cards in learning" />
          <Tile icon="time" color={p.accent} value={kanji.due} label="Cards due now" />
        </View>
      ) : (
        <Text style={s.empty}>
          {kanji ? 'Import an Anki deck in Languages → Japanese → Exercises to follow how many kanji you know.' : 'Kanji stats are not available on this device.'}
        </Text>
      )}
    </ScrollView>
  );
}

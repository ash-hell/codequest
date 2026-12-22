// Manage courses: show or hide built-in courses, edit or delete imported ones, import a new one.
import { router, Stack } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { BigButton, Card, Icon, safeIcon } from '../../components/ui';
import { isBuiltIn, setHidden, useAllCourses } from '../../lib/course-store';
import { lessonsOf } from '../../lib/courses';
import { themed, usePalette } from '../../lib/theme';

const useStyles = themed((p) => StyleSheet.create({
  section: { fontSize: 13, fontWeight: '600', color: p.secondary, textTransform: 'uppercase', marginLeft: 4, marginTop: 8 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 56, paddingVertical: 6 },
  separator: { borderTopWidth: StyleSheet.hairlineWidth, borderColor: p.shadowDark },
  title: { fontSize: 17, color: p.text },
  meta: { fontSize: 13, color: p.secondary },
  empty: { fontSize: 15, color: p.secondary, lineHeight: 21 },
}));

export default function ManageCourses() {
  const p = usePalette();
  const s = useStyles();
  const all = useAllCourses();
  const mine = all.filter((c) => !isBuiltIn(c.course.id));
  const builtIn = all.filter((c) => isBuiltIn(c.course.id));

  const row = ({ course, hidden }: (typeof all)[number], i: number, editable: boolean) => (
    <View key={course.id} style={[s.row, i > 0 && s.separator]}>
      <Icon name={safeIcon(course.icon)} size={24} color={course.color} />
      <Pressable
        style={{ flex: 1 }}
        disabled={!editable}
        onPress={() => router.push({ pathname: '/courses/[id]', params: { id: course.id } })}
        accessibilityRole={editable ? 'button' : undefined}
        accessibilityHint={editable ? 'Edit this course' : undefined}
      >
        <Text style={s.title}>{course.title}</Text>
        <Text style={s.meta}>{lessonsOf(course).length} lesson{lessonsOf(course).length === 1 ? '' : 's'}{hidden ? ' · hidden' : ''}</Text>
      </Pressable>
      {editable && <Icon name="chevron-forward" size={18} color={p.tertiary} />}
      <Switch
        value={!hidden}
        onValueChange={(on) => setHidden(course.id, !on)}
        trackColor={{ true: p.accent }}
        thumbColor="white"
        accessibilityLabel={`Show ${course.title}`}
      />
    </View>
  );

  return (
    <ScrollView contentContainerStyle={{ padding: 20, gap: 12 }}>
      <Stack.Screen options={{ title: 'Courses' }} />
      <BigButton title="Import a course" color={p.accent} onPress={() => router.push('/courses/import')} />

      <Text style={s.section}>My courses</Text>
      <Card style={{ paddingVertical: 8 }}>
        {mine.length ? mine.map((c, i) => row(c, i, true)) : (
          <Text style={[s.empty, { paddingVertical: 10 }]}>
            No course yet. Ask any AI (ChatGPT, Gemini, Claude…) to write one with the prompt from “Import a course”, then
            paste its answer.
          </Text>
        )}
      </Card>

      <Text style={s.section}>Built-in courses</Text>
      <Card style={{ paddingVertical: 8 }}>{builtIn.map((c, i) => row(c, i, false))}</Card>
      <Text style={[s.meta, { marginLeft: 4 }]}>Hidden courses disappear from Learn and Library; your progress is kept.</Text>
    </ScrollView>
  );
}

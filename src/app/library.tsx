// Library: the cheat sheets of the installed courses, then every lesson's reading cards and worked solutions, readable any time.
import { router } from 'expo-router';
import { Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Card, Icon, safeIcon } from '../components/ui';
import { useCourses } from '../lib/course-store';
import { themed, usePalette } from '../lib/theme';

const useStyles = themed((p) => StyleSheet.create({
  head: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  title: { fontSize: 20, fontWeight: '700', color: p.text },
  based: { fontSize: 13, color: p.accent },
  unit: { fontSize: 13, fontWeight: '600', color: p.secondary, textTransform: 'uppercase', marginTop: 10 },
  row: { flexDirection: 'row', alignItems: 'center', minHeight: 44, borderBottomWidth: StyleSheet.hairlineWidth, borderColor: p.shadowDark },
  lesson: { flex: 1, fontSize: 17, color: p.text },
  intent: { fontSize: 13, color: p.secondary },
}));

export default function Library() {
  const courses = useCourses();
  const p = usePalette();
  const s = useStyles();
  return (
    <ScrollView contentInsetAdjustmentBehavior="automatic" contentContainerStyle={{ padding: 20, gap: 20 }}>
      {courses.filter((c) => c.sheets?.length).map((c) => (
      <Card key={`${c.id}-sheets`} style={{ gap: 6 }}>
        <View style={s.head}>
          <Icon name="albums" size={24} color={p.accent} />
          <Text style={s.title}>{c.title} · cheat sheets</Text>
        </View>
        {[...new Set(c.sheets!.map((x) => x.family))].map((family) => (
          <View key={family}>
            <Text style={s.unit}>{family}</Text>
            {c.sheets!.filter((x) => x.family === family).map((sheet) => (
              <Pressable
                key={sheet.id}
                onPress={() => router.push({ pathname: '/sheet/[id]', params: { id: sheet.id } })}
                accessibilityRole="button"
                style={s.row}
              >
                <View style={{ flex: 1, paddingVertical: 8 }}>
                  <Text style={s.lesson}>{sheet.title}</Text>
                  <Text style={s.intent} numberOfLines={1}>{sheet.intent}</Text>
                </View>
                <Icon name="chevron-forward" size={18} color={p.tertiary} />
              </Pressable>
            ))}
          </View>
        ))}
      </Card>
      ))}
      {courses.map((course) => (
        <Card key={course.id} style={{ gap: 6 }}>
          <View style={s.head}>
            <Icon name={safeIcon(course.icon)} size={24} color={course.color} />
            <Text style={s.title}>{course.title}</Text>
          </View>
          {course.basedOn && (
            <Pressable onPress={() => Linking.openURL(course.basedOn!.url)} accessibilityRole="link">
              <Text style={s.based}>Based on {course.basedOn.title}</Text>
            </Pressable>
          )}
          {course.units.map((unit) => (
            <View key={unit.id}>
              <Text style={s.unit}>{unit.title}</Text>
              {unit.lessons.map((lesson) => (
                <Pressable
                  key={lesson.id}
                  onPress={() => router.push({ pathname: '/read/[id]', params: { id: lesson.id } })}
                  accessibilityRole="button"
                  style={s.row}
                >
                  <Text style={s.lesson}>{lesson.title}</Text>
                  <Icon name="chevron-forward" size={18} color={p.tertiary} />
                </Pressable>
              ))}
            </View>
          ))}
        </Card>
      ))}
    </ScrollView>
  );
}

import { router, Tabs } from 'expo-router';
import { Pressable, View, type ColorValue } from 'react-native';
import { Icon, StatsBar } from '../../components/ui';
import { usePalette } from '../../lib/theme';

type IconName = React.ComponentProps<typeof Icon>['name'];
type TabIconProps = { color: ColorValue; size: number; focused: boolean };

function TabIcon({ name, color, size, focused }: TabIconProps & { name: IconName }) {
  return <Icon name={(focused ? name : `${name}-outline`) as IconName} size={size} color={color as string} />;
}

// Library (every reading card and solution) sits in the header: Apple's HIG keeps tab bars to 5 tabs
function LibraryButton({ withStats = false }: { withStats?: boolean }) {
  const p = usePalette();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
      {withStats && <StatsBar />}
      <Pressable onPress={() => router.push('/library')} accessibilityRole="button" accessibilityLabel="Library" hitSlop={10}>
        <Icon name="library-outline" size={22} color={p.accent} />
      </Pressable>
    </View>
  );
}

export default function TabsLayout() {
  const p = usePalette();
  return (
    <Tabs
      screenOptions={{
        headerShadowVisible: false,
        headerTitleStyle: { fontWeight: '700', fontSize: 20 },
        headerTitleAlign: 'left',
        tabBarActiveTintColor: p.accent,
        tabBarInactiveTintColor: p.tertiary,
        tabBarStyle: { backgroundColor: p.bg, borderTopWidth: 0, elevation: 0 },
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Code', tabBarIcon: (t: TabIconProps) => <TabIcon name="code-slash" {...t} />, headerRight: () => <LibraryButton withStats />, headerRightContainerStyle: { paddingRight: 16 } }} />
      <Tabs.Screen name="languages" options={{ title: 'Languages', tabBarIcon: (t: TabIconProps) => <TabIcon name="language" {...t} /> }} />
      <Tabs.Screen name="other" options={{ title: 'Other', tabBarIcon: (t: TabIconProps) => <TabIcon name="apps" {...t} />, headerRight: () => <LibraryButton />, headerRightContainerStyle: { paddingRight: 16 } }} />
      <Tabs.Screen name="stats" options={{ title: 'Stats', tabBarIcon: (t: TabIconProps) => <TabIcon name="stats-chart" {...t} /> }} />
      <Tabs.Screen name="settings" options={{ title: 'Settings', tabBarIcon: (t: TabIconProps) => <TabIcon name="settings" {...t} /> }} />
    </Tabs>
  );
}

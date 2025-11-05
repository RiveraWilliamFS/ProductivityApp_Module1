import { Stack } from 'expo-router';
import { useEffect, useState } from 'react';
import { Platform, useColorScheme } from 'react-native';
import { getTheme, ThemePreference } from '@/services/settings';
import '../styles/global.css';

export default function RootLayout() {
  const system = useColorScheme();
  const [theme, setTheme] = useState<ThemePreference>('system');

  useEffect(() => {
    (async () => {
      const t = await getTheme();
      setTheme(t);
    })();
  }, []);

  useEffect(() => {
    const root = document?.documentElement;
    if (Platform.OS === 'web' && root) {
      root.classList.remove('light', 'dark');
      const apply = theme === 'system' ? (system ?? 'light') : theme;
      root.classList.add(apply);
    }
  }, [theme, system]);

  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Tasks' }} />
      <Stack.Screen name="add-task" options={{ title: 'Add / Edit Task' }} />
      <Stack.Screen name="settings" options={{ title: 'Settings' }} />
    </Stack>
  );
}

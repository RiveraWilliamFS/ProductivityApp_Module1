import { useEffect, useState } from 'react';
import { View, Text, TextInput, Pressable, Platform, Appearance } from 'react-native';
import { saveUserName, getUserName, getTheme, saveTheme, ThemePreference } from '@/services/settings';

export default function Settings() {
  const [name, setName] = useState('');
  const [theme, setTheme] = useState<ThemePreference>('system');

  useEffect(() => { (async () => {
    setName(await getUserName());
    setTheme(await getTheme());
  })(); }, []);

  async function onSave() {
    await saveUserName(name);
    await saveTheme(theme);
    alert('Saved!');
  }

  return (
    <View className="flex-1 bg-[var(--color-bg)] px-4 pt-4">
      <Text className="text-[var(--color-text)] mb-2">Your name</Text>
      <TextInput value={name} onChangeText={setName} placeholder="e.g., Billy" className="px-3 py-2 rounded-xl bg-white dark:bg-neutral-900 text-[var(--color-text)]" />

      <Text className="text-[var(--color-text)] mt-4 mb-2">Theme</Text>
      <View className="flex-row gap-2">
        {(['system','light','dark'] as ThemePreference[]).map(t => (
          <Pressable key={t} onPress={() => setTheme(t)} className={`px-3 py-2 rounded-xl ${theme===t?'bg-blue-600':'bg-neutral-200 dark:bg-neutral-800'}`}>
            <Text className={`${theme===t?'text-white':'text-[var(--color-text)]'}`}>{t}</Text>
          </Pressable>
        ))}
      </View>

      <Pressable onPress={onSave} className="mt-6 px-4 py-3 rounded-xl bg-blue-600">
        <Text className="text-white font-semibold">Save Settings</Text>
      </Pressable>
    </View>
  );
}

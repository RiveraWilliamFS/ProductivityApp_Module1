import * as SecureStore from 'expo-secure-store';

const KEY_USERNAME = 'settings.username';
const KEY_THEME = 'settings.theme'; 

export type ThemePreference = 'light' | 'dark' | 'system';

export async function saveUserName(name: string) {
  await SecureStore.setItemAsync(KEY_USERNAME, name);
}

export async function getUserName() {
  return (await SecureStore.getItemAsync(KEY_USERNAME)) || '';
}

export async function saveTheme(theme: ThemePreference) {
  await SecureStore.setItemAsync(KEY_THEME, theme);
}

export async function getTheme(): Promise<ThemePreference> {
  const v = await SecureStore.getItemAsync(KEY_THEME);
  if (v === 'light' || v === 'dark' || v === 'system') return v;
  return 'system';
}

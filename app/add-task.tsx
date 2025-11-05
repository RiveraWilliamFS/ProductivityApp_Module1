import { useState } from 'react';
import { View, Text, TextInput, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { createTask, Priority } from '@/services/db';

const priorities: Priority[] = ['High','Medium','Low'];
const categories = ['Work','Personal','Health'];

export default function AddTask() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<Priority>('Medium');
  const [category, setCategory] = useState<string>('');

  async function save() {
    if (!title.trim()) return;
    await createTask({ title: title.trim(), description, priority, completed: 0, category });
    router.back();
  }

  return (
    <View className="flex-1 bg-[var(--color-bg)] px-4 pt-4">
      <Text className="text-[var(--color-text)] mb-2">Title</Text>
      <TextInput value={title} onChangeText={setTitle} placeholder="Task title" className="px-3 py-2 rounded-xl bg-white dark:bg-neutral-900 text-[var(--color-text)]" />

      <Text className="text-[var(--color-text)] mt-4 mb-2">Description</Text>
      <TextInput value={description} onChangeText={setDescription} placeholder="Optional" multiline className="px-3 py-2 rounded-xl bg-white dark:bg-neutral-900 text-[var(--color-text)] min-h-[100px]" />

      <Text className="text-[var(--color-text)] mt-4 mb-2">Priority</Text>
      <View className="flex-row gap-2">
        {priorities.map(p => (
          <Pressable key={p} onPress={() => setPriority(p)} className={`px-3 py-2 rounded-xl ${priority===p?'bg-blue-600':'bg-neutral-200 dark:bg-neutral-800'}`}>
            <Text className={`${priority===p?'text-white':'text-[var(--color-text)]'}`}>{p}</Text>
          </Pressable>
        ))}
      </View>

      <Text className="text-[var(--color-text)] mt-4 mb-2">Category (optional)</Text>
      <View className="flex-row gap-2 flex-wrap">
        {categories.map(c => (
          <Pressable key={c} onPress={() => setCategory(c)} className={`px-3 py-2 rounded-xl ${category===c?'bg-blue-600':'bg-neutral-200 dark:bg-neutral-800'}`}>
            <Text className={`${category===c?'text-white':'text-[var(--color-text)]'}`}>{c}</Text>
          </Pressable>
        ))}
      </View>

      <View className="flex-row gap-3 mt-6">
        <Pressable onPress={() => router.back()} className="px-4 py-3 rounded-xl bg-neutral-300 dark:bg-neutral-800">
          <Text className="text-[var(--color-text)]">Cancel</Text>
        </Pressable>
        <Pressable onPress={save} className="px-4 py-3 rounded-xl bg-blue-600">
          <Text className="text-white font-semibold">Save Task</Text>
        </Pressable>
      </View>
    </View>
  );
}

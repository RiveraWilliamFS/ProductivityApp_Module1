import { useEffect, useState } from 'react';
import { View, Text, TextInput, Pressable, Platform, FlatList, RefreshControl } from 'react-native';
import { Link, useFocusEffect } from 'expo-router';
import TaskItem from '@/components/TaskItem';
import { createTask, readTasks, updateTask, deleteTask, Task, stats } from '@/services/db';

type Filter = 'all' | 'active' | 'completed';

export default function Home() {
  const [items, setItems] = useState<Task[]>([]);
  const [filter, setFilter] = useState<Filter>('all');
  const [search, setSearch] = useState('');
  const [stat, setStat] = useState<{total:number;completed:number}>({total:0,completed:0});
  const [refreshing, setRefreshing] = useState(false);

  async function load() {
    const showCompleted = filter === 'completed' ? true : (filter === 'active' ? false : undefined);
  }

  async function refresh() {
    setRefreshing(true);
    try {
      const opts: any = {};
      if (filter === 'active') opts.showCompleted = false;
      if (filter === 'completed') opts.showCompleted = true;
      if (search.trim()) opts.search = search.trim();
      const data = await readTasks(opts);
      setItems(data as Task[]);
      setStat(await stats());
    } finally {
      setRefreshing(false);
    }
  }

  useFocusEffect(() => {
    refresh();
    return () => {};
  });

  useEffect(() => { refresh(); }, [filter]);

  return (
    <View className="flex-1 bg-[var(--color-bg)] px-4 pt-4">
      <View className="flex-row gap-2 items-center">
        <TextInput
          placeholder="Search tasks..."
          value={search}
          onChangeText={setSearch}
          onSubmitEditing={refresh}
          className="flex-1 px-3 py-2 rounded-xl bg-white dark:bg-neutral-900 text-[var(--color-text)]"
        />
        <Link href="/add-task" asChild>
          <Pressable className="px-3 py-2 rounded-xl bg-blue-600">
            <Text className="text-white font-semibold">Add</Text>
          </Pressable>
        </Link>
      </View>

      <View className="flex-row justify-between items-center mt-3">
        <View className="flex-row gap-2">
          {(['all','active','completed'] as Filter[]).map(f => (
            <Pressable key={f} onPress={() => setFilter(f)} className={`px-3 py-1 rounded-full ${filter===f?'bg-blue-600':'bg-neutral-200 dark:bg-neutral-800'}`}>
              <Text className={`${filter===f?'text-white':'text-[var(--color-text)]'}`}>{f ?? f}</Text>
            </Pressable>
          ))}
        </View>
        <Text className="text-[var(--color-text)]">Total: {stat.total} • Done: {stat.completed}</Text>
      </View>

      <FlatList
        className="mt-4"
        data={items}
        keyExtractor={(t) => String(t.id)}
        renderItem={({ item }) => (
          <TaskItem
            task={item}
            onToggle={async () => { await updateTask(item.id!, { completed: item.completed ? 0 : 1 }); refresh(); }}
            onDelete={async () => { await deleteTask(item.id!); refresh(); }}
          />
        )}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={refresh} />}
        ListEmptyComponent={<Text className="mt-10 text-center text-neutral-500">No tasks yet. Add one!</Text>}
      />

      <Link href="/settings" asChild>
        <Pressable className="absolute bottom-6 right-6 bg-neutral-900 dark:bg-neutral-100 rounded-full px-5 py-3">
          <Text className="text-white dark:text-black font-semibold">Settings</Text>
        </Pressable>
      </Link>
    </View>
  );
}

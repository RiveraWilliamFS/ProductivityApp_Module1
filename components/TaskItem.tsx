import { View, Text, Pressable } from 'react-native';
import { Link } from 'expo-router';
import { priorityColors } from '@/constants/colors';
import { Task } from '@/services/db';

type Props = {
  task: Task;
  onToggle: () => void;
  onDelete: () => void;
};

export default function TaskItem({ task, onToggle, onDelete }: Props) {
  const pClass = priorityColors[task.priority as keyof typeof priorityColors] || 'bg-gray-400';
  return (
    <View className="rounded-2xl p-4 mb-3 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700">
      <View className="flex-row items-center justify-between">
        <View className="flex-row items-center gap-2">
          <View className={`w-3 h-3 rounded-full ${pClass}`} />
          <Text className={`font-semibold ${task.completed ? 'line-through text-neutral-400' : 'text-neutral-900 dark:text-neutral-100'}`}>
            {task.title}
          </Text>
        </View>
        <View className="flex-row gap-3">
          <Pressable onPress={onToggle}>
            <Text className="text-blue-600 dark:text-blue-400">{task.completed ? 'Undo' : 'Done'}</Text>
          </Pressable>
          <Pressable onPress={onDelete}>
            <Text className="text-red-600 dark:text-red-400">Delete</Text>
          </Pressable>
        </View>
      </View>
      {task.description ? <Text className="mt-2 text-neutral-600 dark:text-neutral-300">{task.description}</Text> : null}
      {task.category ? <Text className="mt-1 text-xs text-neutral-500">#{task.category}</Text> : null}
    </View>
  );
}

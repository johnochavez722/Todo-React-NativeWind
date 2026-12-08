import { Stack } from "expo-router";
import { useColorScheme } from "nativewind";
import { useState } from "react";
import { FlatList, Pressable, TextInput, View } from "react-native";

import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { THEME } from "@/lib/theme";
import { cn } from "@/lib/utils";

type Todo = {
  id: string;
  title: string;
  done: boolean;
};

type TodoItemProps = {
  todo: Todo;
  onToggle: () => void;
  onDelete: () => void;
};

function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
  return (
    <View className="flex-row items-center gap-3 rounded-lg border border-border bg-card p-3">
      {/*Checkbox*/}
      <Pressable
        onPress={onToggle}
        hitSlop={8}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: todo.done }}
        className={cn(
          "size-6 items-center justify-center rounded-md border-2 border-primary active:opacity-70",
          todo.done && "bg-primary",
        )}
      >
        {todo.done && (
          <Text className="text-xs font-bold text-primary-foreground">✓</Text>
        )}
      </Pressable>

      {/* Title */}
      <Pressable onPress={onToggle} className="flex-1">
        <Text
          className={cn(
            "text-base",
            todo.done && "text-muted-foreground line-through",
          )}
        >
          {todo.title}
        </Text>
      </Pressable>

      {/* Delete */}
      <Button variant="ghost" size="sm" onPress={onDelete}>
        <Text className="text-destructive">Delete</Text>
      </Button>
    </View>
  );
}
export default function TodoScreen() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState("");
  const { colorScheme } = useColorScheme();

  const remaining = todos.filter((todo) => !todo.done).length;

  function addTodo() {
    const trimmed = title.trim();
    if (!trimmed) return;
    setTodos((prev) => [
      { id: Date.now().toString(), title: trimmed, done: false },
      ...prev,
    ]);
    setTitle("");
  }

  function toggleTodo(id: string) {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo,
      ),
    );
  }

  function deleteTodo(id: string) {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  }

  return (
    <View className="flex-1 bg-background">
      <Stack.Screen options={{ title: "Todo Pro Max" }} />
      <View className="gap-4 px-4 pt-4">
        <View className="flex-row items-end justify-between">
          <Text variant="h3">My Todos</Text>
          <Text variant="muted">{remaining} left</Text>
        </View>

        <View className="flex-row items-center gap-2">
          <TextInput
            value={title}
            onChangeText={setTitle}
            onSubmitEditing={addTodo}
            placeholder="What needs doing?"
            placeholderTextColor={THEME[colorScheme ?? "light"].mutedForeground}
            returnKeyType="done"
            className="h-11 flex-1 rounded-md border border-input bg-background px-3 text-base text-foreground focus:border-ring"
          />
          <Button onPress={addTodo} disabled={!title.trim()} className="h-11">
            <Text>Add</Text>
          </Button>
        </View>
      </View>

      <FlatList
        data={todos}
        keyExtractor={(todo) => todo.id}
        contentContainerClassName="gap-2 p-4 pb-safe"
        keyboardShouldPersistTaps="handled"
        renderItem={({ item }) => (
          <TodoItem
            todo={item}
            onToggle={() => toggleTodo(item.id)}
            onDelete={() => deleteTodo(item.id)}
          />
        )}
        ListEmptyComponent={
          <View className="items-center gap-1 py-16">
            <Text className="text-lg font-semibold">Nothing to do yet.</Text>
            <Text variant="muted">Add your first todo above.</Text>
          </View>
        }
      />
      {/* <View className="gap-2 p-4">
        {todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={() => toggleTodo(todo.id)}
            onDelete={() => deleteTodo(todo.id)}
          />
        ))}
      </View> */}
    </View>
  );
}

import { List, Box, Text } from '@backstage/ui';
import { TodoRow } from '../TodoRow';
import type { TodoItem } from '../../types';

export function TodoList({
  todos,
  onToggle,
  onDelete,
  onEdit,
}: {
  todos: TodoItem[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, title: string) => void;
}) {
  if (todos.length === 0) {
    return (
      <Box py="4">
        <Text variant="body-medium" color="secondary">
          No tasks yet. Add one above!
        </Text>
      </Box>
    );
  }

  return (
    <>
      <List aria-label="To-do items">
        {todos.map(todo => (
          <TodoRow
            key={todo.id}
            todo={todo}
            onToggle={onToggle}
            onDelete={onDelete}
            onEdit={onEdit}
          />
        ))}
      </List>
      <Box py="2">
        <Text variant="body-small" color="secondary">
          {todos.filter(t => t.done).length} of {todos.length} completed
        </Text>
      </Box>
    </>
  );
}

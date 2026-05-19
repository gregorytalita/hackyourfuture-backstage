import { Flex, Box, Text } from '@backstage/ui';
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
  return (
    <Flex direction="column" gap="3">
      <Flex align="baseline" justify="between">
        <Text variant="title-small">Your tasks</Text>
        {todos.length > 0 && (
          <Text variant="body-x-small" color="secondary">
            {todos.filter(t => t.done).length} of {todos.length} completed
          </Text>
        )}
      </Flex>

      {todos.length === 0 ? (
        <Box py="6">
          <Text variant="body-medium" color="secondary">
            No tasks yet. Add one above!
          </Text>
        </Box>
      ) : (
        <Flex direction="column" gap="2">
          {todos.map(todo => (
            <TodoRow
              key={todo.id}
              todo={todo}
              onToggle={onToggle}
              onDelete={onDelete}
              onEdit={onEdit}
            />
          ))}
        </Flex>
      )}
    </Flex>
  );
}

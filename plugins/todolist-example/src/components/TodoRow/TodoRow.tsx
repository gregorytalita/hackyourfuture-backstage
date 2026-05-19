import { useState } from 'react';
import {
  Card,
  CardBody,
  Checkbox,
  Button,
  Flex,
  Grid,
  Box,
  Text,
} from '@backstage/ui';
import { EditTodoDialog } from '../EditTodoDialog';
import type { TodoItem } from '../../types';

export function TodoRow({
  todo,
  onToggle,
  onDelete,
  onEdit,
}: {
  todo: TodoItem;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, title: string) => void;
}) {
  const [isEditing, setIsEditing] = useState(false);

  return (
    <>
      <Card>
        <CardBody>
          <Grid.Root columns="12" gap="3" style={{ alignItems: 'center' }}>
            <Grid.Item colSpan="1">
              <Checkbox
                isSelected={todo.done}
                onChange={() => onToggle(todo.id)}
                aria-label={`Mark "${todo.title}" as ${todo.done ? 'not done' : 'done'}`}
              />
            </Grid.Item>
            <Grid.Item colSpan="9">
              <Flex direction="column" gap="0.5">
                <Box display="block">
                  <Text
                    variant="body-medium"
                    style={
                      todo.done
                        ? { textDecoration: 'line-through', opacity: 0.5 }
                        : undefined
                    }
                  >
                    {todo.title}
                  </Text>
                </Box>
                <Text variant="body-x-small" color="secondary">
                  Created {new Date(todo.createdAt).toLocaleDateString()}
                </Text>
              </Flex>
            </Grid.Item>
            <Grid.Item colSpan="2">
              <Flex gap="2" justify="end">
                <Button
                  variant="tertiary"
                  size="small"
                  onPress={() => setIsEditing(true)}
                >
                  Edit
                </Button>
                <Button
                  variant="tertiary"
                  size="small"
                  destructive
                  onPress={() => onDelete(todo.id)}
                >
                  Delete
                </Button>
              </Flex>
            </Grid.Item>
          </Grid.Root>
        </CardBody>
      </Card>
      <EditTodoDialog
        title={todo.title}
        isOpen={isEditing}
        onOpenChange={setIsEditing}
        onSave={newTitle => onEdit(todo.id, newTitle)}
      />
    </>
  );
}

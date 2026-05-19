import { useState } from 'react';
import {
  Button,
  TextField,
  Flex,
  Card,
  CardHeader,
  CardBody,
  Text,
} from '@backstage/ui';

export function AddTodoForm({ onAdd }: { onAdd: (title: string) => void }) {
  const [value, setValue] = useState('');

  const handleSubmit = () => {
    const trimmed = value.trim();
    if (trimmed) {
      onAdd(trimmed);
      setValue('');
    }
  };

  return (
    <Card>
      <CardHeader>
        <Text variant="title-small">Add a task</Text>
      </CardHeader>
      <CardBody>
        <Flex direction="column" gap="3">
          <TextField
            label={null}
            value={value}
            onChange={setValue}
            onKeyDown={(e: React.KeyboardEvent) => {
              if (e.key === 'Enter') handleSubmit();
            }}
            placeholder="What needs to be done?"
          />
          <Flex justify="end">
            <Button variant="primary" onPress={handleSubmit}>
              Add task
            </Button>
          </Flex>
        </Flex>
      </CardBody>
    </Card>
  );
}

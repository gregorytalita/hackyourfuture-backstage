import { useState } from 'react';
import { Button, TextField, Flex, Box } from '@backstage/ui';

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
    <Flex gap="2" align="end">
      <Box style={{ flex: 1 }}>
        <TextField
          label="New task"
          value={value}
          onChange={setValue}
          onKeyDown={(e: React.KeyboardEvent) => {
            if (e.key === 'Enter') handleSubmit();
          }}
          placeholder="What needs to be done?"
        />
      </Box>
      <Button variant="primary" onPress={handleSubmit}>
        Add
      </Button>
    </Flex>
  );
}

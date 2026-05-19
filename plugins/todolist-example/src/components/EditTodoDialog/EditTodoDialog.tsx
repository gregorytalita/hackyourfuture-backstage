import { useState, useEffect } from 'react';
import {
  Button,
  TextField,
  Dialog,
  DialogHeader,
  DialogBody,
  DialogFooter,
} from '@backstage/ui';

export function EditTodoDialog({
  title,
  isOpen,
  onOpenChange,
  onSave,
}: {
  title: string;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (newTitle: string) => void;
}) {
  const [editTitle, setEditTitle] = useState(title);

  useEffect(() => {
    if (isOpen) {
      setEditTitle(title);
    }
  }, [isOpen, title]);

  if (!isOpen) return null;

  return (
    <Dialog isOpen onOpenChange={onOpenChange}>
      <DialogHeader>Edit Task</DialogHeader>
      <DialogBody>
        <TextField
          label="Task title"
          value={editTitle}
          onChange={setEditTitle}
          autoFocus
        />
      </DialogBody>
      <DialogFooter>
        <Button variant="secondary" onPress={() => onOpenChange(false)}>
          Cancel
        </Button>
        <Button
          variant="primary"
          onPress={() => {
            const trimmed = editTitle.trim();
            if (trimmed) {
              onSave(trimmed);
              onOpenChange(false);
            }
          }}
        >
          Save
        </Button>
      </DialogFooter>
    </Dialog>
  );
}

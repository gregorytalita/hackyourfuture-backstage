import { useState } from 'react';
import { ListRow, Checkbox, MenuItem } from '@backstage/ui';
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
      <ListRow
        id={todo.id}
        textValue={todo.title}
        description={`Created ${new Date(todo.createdAt).toLocaleDateString()}`}
        customActions={
          <Checkbox
            isSelected={todo.done}
            onChange={() => onToggle(todo.id)}
            aria-label={`Mark "${todo.title}" as ${todo.done ? 'not done' : 'done'}`}
          />
        }
        menuItems={
          <>
            <MenuItem onAction={() => setIsEditing(true)}>Edit</MenuItem>
            <MenuItem color="danger" onAction={() => onDelete(todo.id)}>
              Delete
            </MenuItem>
          </>
        }
      >
        <span
          style={
            todo.done
              ? { textDecoration: 'line-through', opacity: 0.6 }
              : undefined
          }
        >
          {todo.title}
        </span>
      </ListRow>
      <EditTodoDialog
        title={todo.title}
        isOpen={isEditing}
        onOpenChange={setIsEditing}
        onSave={newTitle => onEdit(todo.id, newTitle)}
      />
    </>
  );
}

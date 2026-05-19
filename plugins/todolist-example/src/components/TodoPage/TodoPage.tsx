import { useState, useCallback } from 'react';
import { Header, Container, Flex } from '@backstage/ui';
import { AddTodoForm } from '../AddTodoForm';
import { TodoList } from '../TodoList';
import type { TodoItem } from '../../types';

let nextId = 3;

const initialTodos: TodoItem[] = [
  {
    id: '1',
    title: 'Install the backend plugin',
    done: false,
    createdBy: 'user:default/guest',
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'Connect the frontend to real data',
    done: false,
    createdBy: 'user:default/guest',
    createdAt: new Date().toISOString(),
  },
];

export function TodoPage() {
  const [todos, setTodos] = useState<TodoItem[]>(initialTodos);

  const handleAdd = useCallback((title: string) => {
    setTodos(prev => [
      ...prev,
      {
        id: String(nextId++),
        title,
        done: false,
        createdBy: 'user:default/guest',
        createdAt: new Date().toISOString(),
      },
    ]);
  }, []);

  const handleToggle = useCallback((id: string) => {
    setTodos(prev =>
      prev.map(t => (t.id === id ? { ...t, done: !t.done } : t)),
    );
  }, []);

  const handleDelete = useCallback((id: string) => {
    setTodos(prev => prev.filter(t => t.id !== id));
  }, []);

  const handleEdit = useCallback((id: string, title: string) => {
    setTodos(prev =>
      prev.map(t => (t.id === id ? { ...t, title } : t)),
    );
  }, []);

  return (
    <>
      <Header title="To-Do List" />
      <Container>
        <Flex direction="column" gap="6">
          <AddTodoForm onAdd={handleAdd} />
          <TodoList
            todos={todos}
            onToggle={handleToggle}
            onDelete={handleDelete}
            onEdit={handleEdit}
          />
        </Flex>
      </Container>
    </>
  );
}

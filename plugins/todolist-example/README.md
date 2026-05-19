# To-Do List Plugin

A Backstage plugin that lets you create, complete, edit, and delete tasks. This
is a learning project designed to show how a real Backstage frontend plugin is
built using React components.

## Running the plugin

Start the app from the root of the repository:

```sh
yarn start
```

Then open [http://localhost:3000/todolist-example](http://localhost:3000/todolist-example)
in your browser.

You can also run the plugin on its own for faster development:

```sh
cd plugins/todolist-example
yarn start
```

## What you can do

- **Add a task** — Type a title and press the "Add task" button (or hit Enter).
- **Mark as done** — Click the checkbox on the left side of a task. The title
  gets a strikethrough to show it is complete.
- **Edit a task** — Click the "Edit" button on a task. A dialog opens where you
  can change the title and save it.
- **Delete a task** — Click the "Delete" button to remove a task from the list.

## How the plugin is organised

All the source code lives inside the `src/` folder. Here is every file and what
it does, explained step by step.

### `src/types.ts` — The shape of a task

This file defines what a "task" looks like in our app. Think of it as a
template. Every task has:

| Field       | What it means                                    |
| ----------- | ------------------------------------------------ |
| `id`        | A unique identifier so the app can tell tasks apart |
| `title`     | The text you type when you create a task         |
| `done`      | Whether the task is finished (`true`) or not (`false`) |
| `createdBy` | Who created the task                             |
| `createdAt` | The date and time when the task was created      |

Other components import this definition so they all agree on the same structure.

### `src/plugin.tsx` — Registering the plugin

This file tells Backstage that our plugin exists. It gives the plugin a name
(`todolist-example`), a URL path (`/todolist-example`), and points to the main
page component. You do not need to change this file unless you want to rename
the plugin or add extra pages.

### `src/components/TodoPage/TodoPage.tsx` — The main page

This is the "brain" of the app. It is responsible for:

1. **Holding the list of tasks in memory.** It uses React's `useState` to keep
   track of all the tasks. When you add, edit, toggle, or delete a task, this
   component updates the list.
2. **Providing handler functions.** Each action (add, toggle, delete, edit) has
   its own function. These functions are passed down to the child components so
   they can trigger changes without managing the data themselves.
3. **Laying out the page.** It renders the Backstage `Header` at the top, then
   a `Container` with two sections stacked vertically: the add-task form and
   the task list.

This pattern is called the **container pattern**: one component owns the data,
and the others just display it and report user actions back up.

### `src/components/AddTodoForm/AddTodoForm.tsx` — The form to create tasks

This component is the card at the top of the page with the heading "Add a task".
It contains:

- A **text input** where you type the task title.
- An **"Add task" button** that creates the task.

When you click the button (or press Enter), the component calls the `onAdd`
function it received from `TodoPage`. After that, it clears the input so you
can type the next task right away. If the input is empty or only contains
spaces, nothing happens — this prevents you from creating blank tasks.

### `src/components/TodoList/TodoList.tsx` — The list of tasks

This component receives the full array of tasks and displays them. It has two
states:

- **Empty state** — When there are no tasks, it shows the message "No tasks
  yet. Add one above!" so the page does not look broken.
- **With tasks** — It shows a "Your tasks" heading, a completion counter
  (for example "1 of 3 completed"), and renders one `TodoRow` card for each
  task.

### `src/components/TodoRow/TodoRow.tsx` — A single task card

Each task is displayed inside its own card. The card uses a 12-column grid
layout to position three areas side by side:

| Grid area (columns) | What it shows                                         |
| -------------------- | ----------------------------------------------------- |
| 1                    | A **checkbox** to mark the task as done or not done   |
| 2 through 10         | The **task title** and the **creation date** below it |
| 11 through 12        | The **Edit** and **Delete** buttons                   |

When a task is marked as done, its title is shown with a line through it and
faded out so you can quickly see which tasks are still open.

Clicking "Edit" does not navigate to a new page. Instead, it opens the
`EditTodoDialog` right on top of the current view.

### `src/components/EditTodoDialog/EditTodoDialog.tsx` — The edit popup

This component shows a dialog (also called a modal or popup) when you press
"Edit" on a task. Inside the dialog you will find:

- A **text input** pre-filled with the current task title.
- A **Cancel** button to close the dialog without saving.
- A **Save** button to apply the new title.

The dialog is **controlled** — it only appears when `TodoRow` tells it to open
(by setting `isOpen` to `true`) and closes when you press Cancel, Save, or
click outside of it. This keeps the open/close logic simple and predictable.

## Project structure at a glance

```
src/
  types.ts                        -- The TodoItem type definition
  plugin.tsx                      -- Registers the plugin with Backstage
  index.ts                        -- Entry point (re-exports the plugin)
  routes.ts                       -- URL route reference
  components/
    TodoPage/
      TodoPage.tsx                -- Main page, owns all the task data
      TodoPage.test.tsx           -- Tests for the page
    AddTodoForm/
      AddTodoForm.tsx             -- Card with input and "Add task" button
    TodoList/
      TodoList.tsx                -- Renders the list of task cards or empty state
      TodoList.test.tsx           -- Tests for the list
    TodoRow/
      TodoRow.tsx                 -- A single task card with checkbox and actions
    EditTodoDialog/
      EditTodoDialog.tsx          -- Popup dialog for editing a task title
```

Each component lives in its own folder with an `index.ts` file that
re-exports it. This means other files can import from the folder name
(for example `import { TodoRow } from '../TodoRow'`) without knowing the
exact filename inside.

## Ideas for improvements

The plugin works, but there is plenty of room to make it better. Here are some
ideas you could try, ordered roughly from easier to more advanced.

### 1. Save tasks in the browser (local storage)

Right now, if you refresh the page all your tasks disappear because they only
live in the application's memory. Browsers have a feature called **local
storage** that lets you save small pieces of data that survive a page refresh.

The idea: every time the task list changes, save it to local storage. When the
page loads, read from local storage instead of starting with the hard-coded
example tasks.

This is a great first improvement because it only requires changes in
`TodoPage.tsx` and does not need a backend server.

### 2. Add a due date to tasks

Each task could have an optional due date so you know when it needs to be
finished. This would involve:

- Adding a `dueDate` field to the `TodoItem` type in `types.ts`.
- Adding a date picker input to `AddTodoForm` and `EditTodoDialog`.
- Showing the due date in `TodoRow`, maybe with a colour change when the
  deadline is close or has passed.

### 3. Add categories for tasks

You could let users assign a category (for example "Work", "Personal",
"Shopping") to each task. This would involve:

- Adding a `category` field to the `TodoItem` type.
- Adding a dropdown or tag selector to the form and edit dialog.
- Optionally, letting users filter the list to only show tasks from a
  specific category.

### 4. Create a backend plugin

A backend plugin would move the task data to a server so that:

- Tasks are stored permanently in a database, not just in the browser.
- Multiple people can see and manage the same task list from different
  computers.
- The app still works after clearing browser data.

Backstage has a backend system that makes it straightforward to create an API
that the frontend can talk to. The scaffolded plugin already includes commented
references to a backend endpoint (`plugin://todolist-example/todos`) — that is
the starting point for wiring things up.

This is the most advanced improvement on the list because it involves learning
about REST APIs, databases, and how Backstage connects the frontend to the
backend.

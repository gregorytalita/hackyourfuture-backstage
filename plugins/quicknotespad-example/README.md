# Quick Notes Pad Plugin

A Backstage plugin that adds a floating notepad available on every page of your
Backstage app. Click the 📝 button in the bottom-right corner to open a popup
where you can type notes. Everything you write is saved automatically in your
browser's local storage, so your notes survive page refreshes and navigation.

This is a beginner-friendly project that shows how to build a Backstage plugin
that lives outside of a regular page — it floats on top of the entire
application rather than being tied to a URL.

## Running the plugin

Start the app from the root of the repository:

```sh
yarn start
```

The notepad button appears in the bottom-right corner of **every page** — there
is no dedicated URL to visit. Just look for the 📝 button.

You can also run the plugin in isolation for faster development:

```sh
cd plugins/quicknotespad-example
yarn start
```

## What you see

- A **floating button** (📝) pinned to the bottom-right corner of the screen.
  It is always visible, no matter which page you are on.
- Click the button to **open the popup**. The button changes to ✕ so you can
  close it again.
- Inside the popup you will find:
  - A **"Quick Notes" header** so you know what the panel is for.
  - A **text area** where you can type as much as you like. It grows when you
    drag the resize handle.
  - A **footer** that reminds you notes are saved automatically.
- **Close the popup** by clicking the ✕ button. Your notes stay saved — open
  it again and they are still there.
- **Refresh the page** or navigate somewhere else — your notes persist because
  they are stored in the browser's local storage.

## How the plugin is organised

All the source code lives inside the `src/` folder. Here is every file and what
it does, explained step by step.

### How this plugin is different from the others

The to-do list, quote, and incident counter plugins are all **page plugins**.
They register a URL (like `/todolist-example`) and their content only appears
when you navigate to that address.

This plugin is an **app root element**. Instead of registering a page, it tells
Backstage: "render this component at the root of the application, on top of
everything else." That is why the notepad button shows up on every page without
needing its own URL. This is done using `AppRootElementBlueprint` instead of
`PageBlueprint` in `plugin.tsx`.

### `src/useLocalStorage.ts` — Reading and writing to local storage

This file contains a custom React hook called `useLocalStorage`. A hook is a
reusable piece of logic that components can plug into. This one does two things:

1. **Reads** the saved notes from the browser's local storage when the
   component first loads. If there is nothing saved yet, it starts with an
   empty string.
2. **Writes** the notes back to local storage every time they change, so
   nothing is lost.

The hook wraps the browser's `localStorage.getItem` and `localStorage.setItem`
calls inside `try/catch` blocks. This is a safety measure — in rare situations
(like private browsing mode on some browsers) local storage can be unavailable,
and we do not want the app to crash.

### `src/plugin.tsx` — Registering the plugin

This file tells Backstage that our plugin exists. Unlike the other example
plugins, it does **not** use `PageBlueprint` (which creates a page at a URL).
Instead, it uses `AppRootElementBlueprint`, which renders a component at the
root of the entire application. This is what makes the notepad float on every
page.

The plugin passes `<NotepadRoot />` as the element to render.

### `src/components/NotepadRoot/NotepadRoot.tsx` — The root component

This is the "brain" of the plugin. It is the component that
`AppRootElementBlueprint` renders. It is responsible for:

1. **Managing the open/closed state.** It uses React's `useState` to track
   whether the popup is visible.
2. **Connecting to local storage.** It calls the `useLocalStorage` hook to get
   the current notes and a function to update them.
3. **Composing the UI.** It renders the `NotepadPopup` (only when open) and
   the `NotepadToggle` button (always visible).

### `src/components/NotepadToggle/NotepadToggle.tsx` — The floating button

This component renders the circular button fixed to the bottom-right corner of
the screen. It shows:

- 📝 when the notepad is **closed** (with an "Open notepad" label for screen
  readers).
- ✕ when the notepad is **open** (with a "Close notepad" label).

The button uses CSS `position: fixed` so it stays in the same spot even when
you scroll the page. It sits on top of other content thanks to a high
`z-index`.

### `src/components/NotepadPopup/NotepadPopup.tsx` — The popup panel

This component renders the floating panel that appears above the toggle button.
It is built with a Backstage `Card` and contains three sections:

| Section       | What it shows                                         |
| ------------- | ----------------------------------------------------- |
| `CardHeader`  | The title "📝 Quick Notes"                            |
| `CardBody`    | A full-width `<textarea>` for typing notes            |
| `CardFooter`  | A small notice: "Saved automatically in your browser" |

The textarea uses the native HTML `<textarea>` element because Backstage UI
does not include a multi-line text input. It is styled to blend in with the
card: no border, inherited font, and a transparent background.

The popup is positioned with CSS `position: fixed` just above the toggle
button, with a shadow to make it look like it floats above the page.

## Project structure at a glance

```
src/
  useLocalStorage.ts              -- Hook to read/write notes in local storage
  plugin.tsx                      -- Registers the plugin as an app root element
  index.ts                        -- Entry point (re-exports the plugin)
  components/
    NotepadRoot/
      NotepadRoot.tsx             -- Root component, owns open/closed state
    NotepadToggle/
      NotepadToggle.tsx           -- Floating button in the bottom-right corner
      NotepadToggle.test.tsx      -- Tests for the toggle button
    NotepadPopup/
      NotepadPopup.tsx            -- Popup card with the text area
      NotepadPopup.test.tsx       -- Tests for the popup
```

Each component lives in its own folder with an `index.ts` file that re-exports
it. This means other files can import from the folder name (for example
`import { NotepadPopup } from '../NotepadPopup'`) without knowing the exact
filename inside.

## Ideas for improvements

The plugin works, but there is plenty of room to make it better. Here are some
ideas you could try, ordered roughly from easier to more advanced.

### 1. Add a "Clear notes" button

A small button inside the popup that erases everything and starts fresh. This
only requires adding a button to `NotepadPopup` that calls `onChange('')`.

### 2. Support multiple notes

Instead of a single text area, let users create named notes (like tabs). Each
note would be stored separately in local storage. This would involve managing
an array of notes and adding a tab bar or dropdown to switch between them.

### 3. Add Markdown preview

Show a live preview of the notes rendered as Markdown next to (or below) the
text area. You could use a lightweight Markdown library to convert the text into
formatted HTML as the user types.

### 4. Store notes per Backstage service entity

Backstage has a concept of **entities** — services, websites, libraries, and
other components that your organisation owns. You could tie notes to the entity
the user is currently viewing, so each service has its own notepad. This would
involve reading the current entity from the Backstage catalog context and using
the entity name as part of the local storage key.

### 5. Create a backend plugin to share notes

A backend plugin would move the notes to a server so that:

- Notes are accessible from any computer, not just the browser where they were
  written.
- Team members can share notes on a service — useful for runbooks, on-call
  handoffs, or debugging context.
- You could add features like note history, conflict resolution, or
  collaborative editing.

This is the most advanced improvement on the list because it involves learning
about REST APIs, databases, and how Backstage connects the frontend to the
backend.

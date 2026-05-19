# Incident Counter Plugin

A Backstage plugin that tracks how many days your team has gone without an
incident. It celebrates milestones with emojis and resets to zero when someone
reports a new incident. This is a beginner-friendly project that shows how a
Backstage frontend plugin is built using React components.

## Running the plugin

Start the app from the root of the repository:

```sh
yarn start
```

Then open [http://localhost:3000/incidentcounter-example](http://localhost:3000/incidentcounter-example)
in your browser.

You can also run the plugin on its own for faster development:

```sh
cd plugins/incidentcounter-example
yarn start
```

## What you see

When you open the page you will see:

- A **header** at the top with the title "Incident Counter".
- A **card** in the centre showing a big number (the day count), a milestone
  emoji, and a short celebratory message.
- A red **"🚨 Report Incident"** button. Pressing it resets the counter to
  zero.
- A small line of text showing the date of the last incident.

The plugin starts with the last incident set to seven days ago so you can see
the counter in action straight away.

## Milestone emojis

The emoji and message change as your incident-free streak grows:

| Days          | Emoji | Message                              |
| ------------- | ----- | ------------------------------------ |
| 0             | 🔥    | It's fine. Everything is fine.       |
| 1             | 😅    | One day down, fingers crossed!       |
| 3             | 🙂    | Three days strong!                   |
| 7             | 😊    | A full week! Keep it up!             |
| 14            | 🎉    | Two weeks! Party time!               |
| 30            | 🏆    | A whole month! Legendary!            |
| 60            | 🚀    | To infinity and beyond!              |
| 90            | ⭐    | Hall of fame material!               |
| 100           | 🦄    | Unicorn status achieved!             |

If you want to add new milestones or change the messages, open
`src/milestones.ts` and add a new object to the array. Keep the array sorted
from highest to lowest `minDays` so the picker finds the right match.

## How the plugin is organised

All the source code lives inside the `src/` folder. Here is every file and what
it does, explained step by step.

### `src/types.ts` — The shape of a milestone

This file defines what a "milestone" looks like in our app. Every milestone has
three pieces of information:

| Field     | What it means                                         |
| --------- | ----------------------------------------------------- |
| `minDays` | The minimum number of incident-free days to reach it  |
| `emoji`   | The emoji displayed when this milestone is active     |
| `message` | A short fun message shown below the emoji             |

### `src/milestones.ts` — The milestone definitions and picker

This file contains the array of milestones (listed above) and a helper function
called `getMilestone`. The function receives a number of days and walks through
the array to find the highest milestone that the streak has reached.

For example, if the counter is at 10 days, the function skips all milestones
above 10 and returns the one for 7 days (😊 "A full week! Keep it up!").

### `src/plugin.tsx` — Registering the plugin

This file tells Backstage that our plugin exists. It gives the plugin a name
(`incidentcounter-example`), a URL path (`/incidentcounter-example`), and
points to the main page component. You do not need to change this file unless
you want to rename the plugin or add extra pages.

### `src/components/CounterPage/CounterPage.tsx` — The main page

This is the "brain" of the app. It is responsible for:

1. **Storing the last incident date.** It uses React's `useState` to remember
   when the last incident happened. The app starts with a date seven days in
   the past so the counter is not empty on first visit.
2. **Calculating the day count.** A small helper function (`daysBetween`)
   works out how many full days have passed between the last incident date and
   today. This number is passed down to the card.
3. **Handling the reset.** When you press the "🚨 Report Incident" button, the
   last incident date is set to right now, which brings the counter back to
   zero.
4. **Laying out the page.** It renders the Backstage `Header` at the top, then
   a centred column with the counter card, the report button, and a line
   showing the last incident date.

### `src/components/CounterCard/CounterCard.tsx` — The counter card

This component receives the number of days and renders the main display. It
uses `getMilestone` to look up the right emoji and message, then shows three
things stacked vertically inside a Backstage `Card`:

1. The **milestone emoji and message** (via the `MilestoneDisplay` component).
2. The **day count** in a large, bold font.
3. The label **"days without incidents"** (or "day" when the count is exactly
   one).

The card handles no logic — it only receives a number and displays it. This
makes it easy to reuse if you ever want to show the counter somewhere else in
your Backstage app.

### `src/components/MilestoneDisplay/MilestoneDisplay.tsx` — The emoji and message

This is a small, focused component. It receives a milestone object and renders
the emoji in a large size with the message below it in italic secondary text.

Pulling this into its own component keeps `CounterCard` clean and makes it
simple to change the visual style of the milestone area without touching the
rest of the card.

## Project structure at a glance

```
src/
  types.ts                        -- The Milestone type definition
  milestones.ts                   -- Array of milestones + picker function
  plugin.tsx                      -- Registers the plugin with Backstage
  index.ts                        -- Entry point (re-exports the plugin)
  routes.ts                       -- URL route reference
  components/
    CounterPage/
      CounterPage.tsx             -- Main page, owns the incident date state
      CounterPage.test.tsx        -- Tests for the page
    CounterCard/
      CounterCard.tsx             -- Displays the day count, emoji, and label
      CounterCard.test.tsx        -- Tests for the card
    MilestoneDisplay/
      MilestoneDisplay.tsx        -- Renders the milestone emoji and message
```

Each component lives in its own folder with an `index.ts` file that re-exports
it. This means other files can import from the folder name (for example
`import { CounterCard } from '../CounterCard'`) without knowing the exact
filename inside.

## Ideas for improvements

The plugin works, but there is plenty of room to make it better. Here are some
ideas you could try, ordered roughly from easier to more advanced.

### 1. Save the counter in the browser (local storage)

Right now, if you refresh the page the counter resets to its starting value
because it only lives in the application's memory. Browsers have a feature
called **local storage** that lets you save small pieces of data that survive a
page refresh.

The idea: every time the user reports an incident, save the date to local
storage. When the page loads, read from local storage instead of using the
hard-coded starting date.

This is a great first improvement because it only requires changes in
`CounterPage.tsx` and does not need a backend server.

### 2. Add an incident log

Instead of only tracking the most recent incident, you could keep a history of
all past incidents. Each entry could include a date and an optional description
of what happened. This would let the team look back at patterns and see how
often incidents occur.

### 3. Track counters per Backstage service entity

Backstage has a concept of **entities** — services, websites, libraries, and
other components that your organisation owns. Instead of one global counter, you
could create a counter for each entity so that every service tracks its own
incident-free streak.

This would involve reading the entity from the Backstage catalog API and
storing a separate last-incident date for each one.

### 4. Integrate with PagerDuty

PagerDuty is a tool that many teams use to manage on-call alerts and incidents.
Instead of manually pressing the "Report Incident" button, you could connect
the plugin to the PagerDuty API so that the counter resets automatically
whenever a real incident is triggered.

This would teach you how to call an external API from a Backstage plugin and
how to handle authentication with third-party services.

### 5. Create a backend plugin to share the counter

A backend plugin would move the incident date to a server so that:

- The counter is shared across the whole team — everyone sees the same number
  regardless of which computer they use.
- The state is stored permanently in a database, not just in one person's
  browser.
- You could add features like team-level leaderboards or weekly summary
  notifications.

This is the most advanced improvement on the list because it involves learning
about REST APIs, databases, and how Backstage connects the frontend to the
backend.

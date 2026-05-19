# Quote of the Day Plugin

A Backstage plugin that shows a random light-hearted tech quote every time you
visit the page. Click a button to get a new one. This is a simple, beginner-
friendly project that demonstrates how a Backstage frontend plugin is put
together.

## Running the plugin

Start the app from the root of the repository:

```sh
yarn start
```

Then open [http://localhost:3000/teamquoteoftheday-example](http://localhost:3000/teamquoteoftheday-example)
in your browser.

You can also run the plugin on its own for faster development:

```sh
cd plugins/teamquoteoftheday-example
yarn start
```

## What you see

When you open the page you will see:

- A **header** at the top with the title "Quote of the Day".
- A **card** in the centre of the page displaying a quote in italic text,
  wrapped in quotation marks, with the author's name below it.
- A **"Show another quote"** button underneath the card. Each press picks a
  new random quote from the collection.

Every time you navigate to the page, a different quote is chosen at random.

## How the plugin is organised

All the source code lives inside the `src/` folder. Here is every file and what
it does, explained step by step.

### `src/types.ts` — The shape of a quote

This file defines what a "quote" looks like in our app. Every quote has two
pieces of information:

| Field    | What it means                             |
| -------- | ----------------------------------------- |
| `text`   | The quote itself                          |
| `author` | The person (or joke attribution) who said it |

Other files import this definition so they all agree on the same structure.

### `src/quotes.ts` — The collection of quotes

This file contains an array of 20 tech-themed quotes and a helper function
called `getRandomQuote`. The function picks one quote at random from the array
every time it is called.

If you want to add your own quotes, open this file and add a new object to the
array following the same pattern:

```ts
{
  text: "Your quote here.",
  author: "Who said it",
},
```

That is all it takes — the rest of the app will pick it up automatically.

### `src/plugin.tsx` — Registering the plugin

This file tells Backstage that our plugin exists. It gives the plugin a name
(`teamquoteoftheday-example`), a URL path (`/teamquoteoftheday-example`), and
points to the main page component. You do not need to change this file unless
you want to rename the plugin or add extra pages.

### `src/components/QuotePage/QuotePage.tsx` — The main page

This component puts the whole page together. It is responsible for:

1. **Picking a random quote.** It calls `getRandomQuote()` once when the page
   loads and stores the result. The quote only changes when you press the
   "Show another quote" button, not on every tiny screen update.
2. **Laying out the page.** It renders the Backstage `Header` at the top,
   then a centred column containing the `QuoteCard` and the refresh button.
3. **Handling the refresh.** When you press the button, it tells React to
   re-pick a quote, which causes `QuoteCard` to display the new one.

### `src/components/QuoteCard/QuoteCard.tsx` — The quote card

This is the visual heart of the plugin. It receives a single quote and renders
it inside a Backstage `Card` component. The layout is:

- The quote text is displayed in **italic**, centred, using a medium title
  font size for emphasis. Quotation marks (&ldquo; and &rdquo;) wrap the text
  to give it a polished look.
- The author name sits below the quote in a smaller, secondary-coloured font,
  preceded by an em-dash (&mdash;).

The card itself handles no logic — it only receives a quote and displays it.
This makes it easy to reuse in other places if you ever want to show a quote
somewhere else in your Backstage app.

## Project structure at a glance

```
src/
  types.ts                        -- The Quote type definition
  quotes.ts                       -- Array of quotes + random picker function
  plugin.tsx                      -- Registers the plugin with Backstage
  index.ts                        -- Entry point (re-exports the plugin)
  routes.ts                       -- URL route reference
  components/
    QuotePage/
      QuotePage.tsx               -- Main page, picks a quote and lays out the UI
      QuotePage.test.tsx          -- Tests for the page
    QuoteCard/
      QuoteCard.tsx               -- Displays a single quote inside a styled card
      QuoteCard.test.tsx          -- Tests for the card
```

Each component lives in its own folder with an `index.ts` file that
re-exports it. This means other files can import from the folder name
(for example `import { QuoteCard } from '../QuoteCard'`) without knowing the
exact filename inside.

## Ideas for improvements

The plugin works, but there is plenty of room to make it better. Here are some
ideas you could try, ordered roughly from easier to more advanced.

### 1. Let users add their own quotes

Right now the quotes are hard-coded in `quotes.ts`. You could add a form (like
the one in the to-do list plugin) that lets users type in a new quote and
author. The new quote would be added to the list in memory and could appear on
the next refresh.

This is a great first step because it reuses patterns you have already seen in
the to-do list plugin: a text input, a button, and updating React state.

### 2. Save favourite quotes in the browser (local storage)

Browsers have a feature called **local storage** that lets you save small
pieces of data that survive a page refresh. You could add a "Save to
favourites" button on the card, store the saved quotes in local storage, and
show a separate "My favourites" section below the main card.

### 3. Show a different quote each day (not each visit)

Instead of picking a completely random quote on every page load, you could use
today's date to choose one. That way everyone on the team sees the same quote
for the whole day, and it only changes at midnight. A simple approach: turn the
date into a number and use it to pick an index from the array.

### 4. Fetch quotes from an external API

There are free public APIs that return random quotes (for example, the
quotable.io API). Instead of keeping the quotes in a local file, you could
fetch a fresh quote from the internet each time. This would teach you how to
make HTTP requests from a React component and handle loading and error states.

### 5. Create a backend plugin to share quotes across the team

A backend plugin would move the quote collection to a server so that:

- Team members can submit new quotes and everyone sees them.
- Quotes are stored permanently in a database, not just in a file.
- You could add features like voting on quotes or showing the most popular
  quote of the week.

This is the most advanced improvement on the list because it involves learning
about REST APIs, databases, and how Backstage connects the frontend to the
backend.

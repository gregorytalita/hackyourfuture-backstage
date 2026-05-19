import type { Quote } from './types';

const quotes: Quote[] = [
  {
    text: "It works on my machine. Ship the machine.",
    author: "Every developer ever",
  },
  {
    text: "There are only two hard things in Computer Science: cache invalidation, naming things, and off-by-one errors.",
    author: "Leon Bambrick",
  },
  {
    text: "The best error message is the one that never shows up.",
    author: "Thomas Fuchs",
  },
  {
    text: "Code is like humour. When you have to explain it, it's bad.",
    author: "Cory House",
  },
  {
    text: "First, solve the problem. Then, write the code.",
    author: "John Johnson",
  },
  {
    text: "Programming is the art of telling another human being what one wants the computer to do.",
    author: "Donald Knuth",
  },
  {
    text: "Any fool can write code that a computer can understand. Good programmers write code that humans can understand.",
    author: "Martin Fowler",
  },
  {
    text: "Talk is cheap. Show me the code.",
    author: "Linus Torvalds",
  },
  {
    text: "A user interface is like a joke. If you have to explain it, it's not that good.",
    author: "Martin LeBlanc",
  },
  {
    text: "The most disastrous thing that you can ever learn is your first programming language.",
    author: "Alan Kay",
  },
  {
    text: "Weeks of coding can save you hours of planning.",
    author: "Unknown",
  },
  {
    text: "Before software can be reusable it first has to be usable.",
    author: "Ralph Johnson",
  },
  {
    text: "In theory, there is no difference between theory and practice. But in practice, there is.",
    author: "Jan L. A. van de Snepscheut",
  },
  {
    text: "Copy-and-paste is a design error.",
    author: "David Parnas",
  },
  {
    text: "Deleted code is debugged code.",
    author: "Jeff Sickel",
  },
  {
    text: "If debugging is the process of removing bugs, then programming must be the process of putting them in.",
    author: "Edsger W. Dijkstra",
  },
  {
    text: "Simplicity is the soul of efficiency.",
    author: "Austin Freeman",
  },
  {
    text: "Make it work, make it right, make it fast.",
    author: "Kent Beck",
  },
  {
    text: "Software is a great combination between artistry and engineering.",
    author: "Bill Gates",
  },
  {
    text: "Sometimes it pays to stay in bed on Monday rather than spending the rest of the week debugging Monday's code.",
    author: "Dan Salomon",
  },
];

export function getRandomQuote(): Quote {
  const index = Math.floor(Math.random() * quotes.length);
  return quotes[index];
}

import type { Milestone } from './types';

const milestones: Milestone[] = [
  { minDays: 100, emoji: '🦄', message: "Unicorn status achieved!" },
  { minDays: 90, emoji: '⭐', message: "Hall of fame material!" },
  { minDays: 60, emoji: '🚀', message: "To infinity and beyond!" },
  { minDays: 30, emoji: '🏆', message: "A whole month! Legendary!" },
  { minDays: 14, emoji: '🎉', message: "Two weeks! Party time!" },
  { minDays: 7, emoji: '😊', message: "A full week! Keep it up!" },
  { minDays: 3, emoji: '🙂', message: "Three days strong!" },
  { minDays: 1, emoji: '😅', message: "One day down, fingers crossed!" },
  { minDays: 0, emoji: '🔥', message: "It's fine. Everything is fine." },
];

export function getMilestone(days: number): Milestone {
  return milestones.find(m => days >= m.minDays) ?? milestones[milestones.length - 1];
}

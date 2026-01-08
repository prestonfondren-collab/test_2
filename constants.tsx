
import { Habit, Goal, ActivityData } from './types';

export const INITIAL_HABITS: Habit[] = [
  { id: '1', name: 'Morning Meditation', category: 'Mindset', streak: 12, completedDays: [], goalPerWeek: 7, color: 'bg-indigo-500' },
  { id: '2', name: 'Deep Work Session', category: 'Productivity', streak: 5, completedDays: [], goalPerWeek: 5, color: 'bg-emerald-500' },
  { id: '3', name: 'Exercise', category: 'Health', streak: 3, completedDays: [], goalPerWeek: 4, color: 'bg-rose-500' },
  { id: '4', name: 'Reading', category: 'Learning', streak: 21, completedDays: [], goalPerWeek: 7, color: 'bg-amber-500' },
];

export const INITIAL_GOALS: Goal[] = [
  { id: 'g1', title: 'Run a Half Marathon', targetDate: '2024-12-15', progress: 65, category: 'health' },
  { id: 'g2', title: 'Learn Advanced React', targetDate: '2024-09-30', progress: 40, category: 'learning' },
  { id: 'g3', title: 'Launch Side Project', targetDate: '2024-10-20', progress: 20, category: 'career' },
];

export const MOCK_ACTIVITY: ActivityData[] = [
  { day: 'Mon', score: 65 },
  { day: 'Tue', score: 40 },
  { day: 'Wed', score: 85 },
  { day: 'Thu', score: 70 },
  { day: 'Fri', score: 90 },
  { day: 'Sat', score: 55 },
  { day: 'Sun', score: 30 },
];

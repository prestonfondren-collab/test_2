
export interface Habit {
  id: string;
  name: string;
  category: string;
  streak: number;
  completedDays: string[]; // ISO Date strings
  goalPerWeek: number;
  color: string;
}

export interface Goal {
  id: string;
  title: string;
  targetDate: string;
  progress: number; // 0 to 100
  category: 'health' | 'career' | 'learning' | 'personal';
}

export interface DailyReflection {
  date: string;
  mood: number; // 1-5
  journal: string;
  gratitude: string;
}

export interface ActivityData {
  day: string;
  score: number;
}

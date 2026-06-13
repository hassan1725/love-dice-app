export type Language = 'en' | 'fa' | 'ar';
export type ThemeMode = 'light' | 'dark';

export type CategoryId = 
  | 'romantic' 
  | 'conversation' 
  | 'adventure' 
  | 'daily_challenge' 
  | 'intimacy' 
  | 'wellness'
  | 'fantasy';

export interface DiceActivity {
  id: string;
  categoryId: CategoryId;
  content: {
    en: string;
    fa: string;
    ar: string;
  };
  difficulty?: 'easy' | 'medium' | 'hard';
}

export interface Achievement {
  id: string;
  title: Record<Language, string>;
  description: Record<Language, string>;
  icon: string;
  unlockedAt?: number;
}

export interface UserStats {
  totalRolls: number;
  completedActivities: number;
  streakDays: number;
  lastActive: number;
}

export interface AppState {
  language: Language;
  theme: ThemeMode;
  stats: UserStats;
  favorites: string[];
  history: { activityId: string; timestamp: number }[];
  achievements: Achievement[];
}

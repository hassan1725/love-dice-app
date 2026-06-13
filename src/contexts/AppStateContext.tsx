import React, { createContext, useContext, useEffect, useState } from 'react';
import { AppState, Language, ThemeMode } from '../types';

interface AppStateContextType {
  state: AppState;
  setLanguage: (lang: Language) => void;
  setTheme: (theme: ThemeMode) => void;
  toggleFavorite: (activityId: string) => void;
  addHistory: (activityId: string) => void;
  resetData: () => void;
}

const defaultState: AppState = {
  language: 'en',
  theme: 'light',
  stats: {
    totalRolls: 0,
    completedActivities: 0,
    streakDays: 0,
    lastActive: Date.now(),
  },
  favorites: [],
  history: [],
  achievements: [],
};

const AppStateContext = createContext<AppStateContextType | undefined>(undefined);

export const AppStateProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AppState>(() => {
    try {
      const stored = localStorage.getItem('loveDiceState');
      if (stored) return JSON.parse(stored);
    } catch (e) {
      console.error('Failed to load state', e);
    }
    return defaultState;
  });

  useEffect(() => {
    localStorage.setItem('loveDiceState', JSON.stringify(state));
    // Apply theme
    if (state.theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    // Apply RTL
    if (state.language === 'fa' || state.language === 'ar') {
      document.documentElement.dir = 'rtl';
    } else {
      document.documentElement.dir = 'ltr';
    }
  }, [state]);

  const setLanguage = (language: Language) => setState(s => ({ ...s, language }));
  const setTheme = (theme: ThemeMode) => setState(s => ({ ...s, theme }));
  
  const toggleFavorite = (activityId: string) => {
    setState(s => {
      const exists = s.favorites.includes(activityId);
      return {
        ...s,
        favorites: exists ? s.favorites.filter(id => id !== activityId) : [...s.favorites, activityId]
      };
    });
  };

  const addHistory = (activityId: string) => {
    setState(s => {
      const now = Date.now();
      
      // Basic streak logic
      const lastActiveDate = new Date(s.stats.lastActive).toDateString();
      const todayDate = new Date().toDateString();
      let newStreak = s.stats.streakDays;
      if (lastActiveDate !== todayDate) {
        newStreak += 1; // Simplistic streak tracking
      }

      return {
        ...s,
        history: [{ activityId, timestamp: now }, ...s.history],
        stats: {
          ...s.stats,
          totalRolls: s.stats.totalRolls + 1,
          completedActivities: s.stats.completedActivities + 1,
          streakDays: Math.max(newStreak, 1),
          lastActive: now,
        }
      };
    });
  };

  const resetData = () => {
    setState({ ...defaultState, language: state.language, theme: state.theme });
  };

  return (
    <AppStateContext.Provider value={{ state, setLanguage, setTheme, toggleFavorite, addHistory, resetData }}>
      {children}
    </AppStateContext.Provider>
  );
};

export const useAppState = () => {
  const context = useContext(AppStateContext);
  if (!context) throw new Error('useAppState must be used within AppStateProvider');
  return context;
};

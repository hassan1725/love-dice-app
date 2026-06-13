import React from 'react';
import { useAppState } from '../../contexts/AppStateContext';
import { getTranslation } from '../../lib/i18n';
import { getActivitiesByCategory } from '../../data/diceData';
import { Star, Clock } from 'lucide-react';

export default function ChallengesView() {
  const { state, toggleFavorite, addHistory } = useAppState();
  const t = (key: any) => getTranslation(state.language, key);
  
  const dailyChallenges = getActivitiesByCategory('daily_challenge');

  return (
    <div className="p-6 pb-24 max-w-lg mx-auto">
      <header className="mb-6 mt-4 pt-4">
        <h1 className="text-2xl font-bold">{t('daily_challenge')}</h1>
        <p className="text-gray-500 text-sm mt-1">New challenges every day to keep things fresh.</p>
      </header>

      <div className="space-y-4">
        {dailyChallenges.map((challenge, index) => {
          const colors = [
            'from-emerald-400 to-teal-500',
            'from-amber-400 to-orange-500',
            'from-rose-400 to-red-500'
          ];
          const labels = ['Easy', 'Medium', 'Hard'];

          return (
            <div key={challenge.id} className="bg-white dark:bg-gray-800 rounded-3xl p-5 shadow-sm border border-gray-100 dark:border-gray-700 relative overflow-hidden">
              <div className={`absolute top-0 left-0 w-2 h-full bg-gradient-to-b ${colors[index]}`} />
              <div className="pl-4">
                <div className="flex justify-between items-center mb-3">
                  <span className={`text-xs font-bold uppercase tracking-wider text-${colors[index].split('-')[1]}-600 dark:text-${colors[index].split('-')[1]}-400`}>
                    {labels[index]}
                  </span>
                  <div className="flex items-center text-gray-400 text-xs gap-1">
                    <Clock size={12} /> 24h Left
                  </div>
                </div>
                <p className="text-lg font-medium mb-4">{challenge.content[state.language]}</p>
                <div className="flex justify-between items-center">
                  <button 
                    onClick={() => addHistory(challenge.id)}
                    className="text-sm font-semibold text-gray-900 border border-gray-200 dark:border-gray-600 dark:text-white px-4 py-2 rounded-full"
                  >
                    {t('complete')}
                  </button>
                  <button 
                    onClick={() => toggleFavorite(challenge.id)}
                    className="p-2 text-gray-400 hover:text-pink-500 transition-colors"
                  >
                     <Star size={20} fill={state.favorites.includes(challenge.id) ? "currentColor" : "none"} />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

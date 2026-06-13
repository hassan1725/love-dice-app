import React from 'react';
import { useAppState } from '../../contexts/AppStateContext';
import { getTranslation } from '../../lib/i18n';
import { Flame, Star, Activity } from 'lucide-react';

export default function HomeView() {
  const { state } = useAppState();
  const t = (key: any) => getTranslation(state.language, key);

  return (
    <div className="p-6 pb-24 max-w-lg mx-auto">
      <header className="mb-8 mt-4 pt-4 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
            Love Dice
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">{t('welcome')}</p>
        </div>
      </header>

      {/* Stats Summary */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="bg-white dark:bg-gray-800 p-4 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col items-center justify-center text-center">
          <Flame className="text-orange-500 mb-2" size={28} />
          <h3 className="text-2xl font-bold">{state.stats.streakDays}</h3>
          <p className="text-xs text-gray-500 dark:text-gray-400">{t('streak')}</p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-4 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col items-center justify-center text-center">
          <Activity className="text-blue-500 mb-2" size={28} />
          <h3 className="text-2xl font-bold">{state.stats.completedActivities}</h3>
          <p className="text-xs text-gray-500 dark:text-gray-400">{t('activities_completed')}</p>
        </div>
      </div>

      {/* Daily Challenge Card */}
      <div className="bg-gradient-to-br from-pink-500 to-purple-600 rounded-3xl p-6 text-white shadow-md relative overflow-hidden mb-8">
        <div className="absolute top-0 right-0 -mr-8 -mt-8 opacity-20">
          <Star size={120} />
        </div>
        <h2 className="text-xl font-bold mb-2 relative z-10">{t('daily_challenge')}</h2>
        <p className="mb-6 opacity-90 relative z-10 text-sm">Complete today's challenge to keep your streak alive!</p>
        <button className="bg-white text-purple-600 font-semibold py-2 px-6 rounded-full inline-flex items-center gap-2 hover:bg-gray-50 transition-colors relative z-10 text-sm">
          {t('start')}
        </button>
      </div>
      
      {/* Categories Preview */}
      <div className="space-y-4">
        <h3 className="font-bold text-lg text-gray-800 dark:text-gray-200">Categories</h3>
        <div className="grid grid-cols-2 gap-4">
           {['romantic', 'conversation', 'adventure', 'intimacy', 'wellness', 'fantasy'].map(cat => (
             <div key={cat} className="bg-white dark:bg-gray-800 p-4 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm flex items-center gap-3">
               <div className="w-10 h-10 rounded-full bg-pink-100 dark:bg-pink-900/30 flex items-center justify-center text-pink-500">
                  <Star size={20} />
               </div>
               <span className="font-medium text-sm">{t(cat as any)}</span>
             </div>
           ))}
        </div>
      </div>

    </div>
  );
}

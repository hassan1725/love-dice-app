import React from 'react';
import { useAppState } from '../../contexts/AppStateContext';
import { getTranslation } from '../../lib/i18n';
import { activities } from '../../data/diceData';
import { HeartOff } from 'lucide-react';

export default function FavoritesView() {
  const { state, toggleFavorite } = useAppState();
  const t = (key: any) => getTranslation(state.language, key);
  
  const favoriteActivities = activities.filter(a => state.favorites.includes(a.id));

  return (
    <div className="p-6 pb-24 max-w-lg mx-auto h-full flex flex-col">
      <header className="mb-6 mt-4 pt-4">
        <h1 className="text-2xl font-bold">{t('favorites')}</h1>
      </header>

      {favoriteActivities.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-gray-400">
          <HeartOff size={48} className="mb-4 opacity-50" />
          <p>{t('no_favorites')}</p>
        </div>
      ) : (
        <div className="space-y-4">
          {favoriteActivities.map(activity => (
            <div key={activity.id} className="bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex justify-between items-start">
              <div>
                <span className="text-[10px] font-bold uppercase text-pink-500 mb-1 block">
                  {t(activity.categoryId as any)}
                </span>
                <p className="font-medium pr-4">{activity.content[state.language]}</p>
              </div>
              <button 
                onClick={() => toggleFavorite(activity.id)}
                className="text-pink-500 p-2 -mr-2 -mt-2"
              >
                <HeartOff size={18} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

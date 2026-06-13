import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useAppState } from '../../contexts/AppStateContext';
import { getTranslation } from '../../lib/i18n';
import { CategoryId, DiceActivity } from '../../types';
import { getActivitiesByCategory } from '../../data/diceData';
import { Heart, RefreshCw, Check, ArrowLeft } from 'lucide-react';

const CATEGORIES: { id: CategoryId, icon: string, color: string }[] = [
  { id: 'romantic', icon: '💖', color: 'from-pink-400 to-pink-600' },
  { id: 'conversation', icon: '💬', color: 'from-blue-400 to-blue-600' },
  { id: 'adventure', icon: '🚀', color: 'from-orange-400 to-orange-600' },
  { id: 'intimacy', icon: '🔥', color: 'from-red-400 to-red-600' },
  { id: 'wellness', icon: '🧘', color: 'from-teal-400 to-teal-600' },
  { id: 'fantasy', icon: '✨', color: 'from-indigo-400 to-indigo-600' },
];

export default function DiceView() {
  const { state, toggleFavorite, addHistory } = useAppState();
  const t = (key: any) => getTranslation(state.language, key);
  
  const [viewMode, setViewMode] = useState<'grid' | 'dice'>('grid');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('romantic');
  const [activeCard, setActiveCard] = useState<DiceActivity | null>(null);
  const [isRolling, setIsRolling] = useState(false);

  const openDice = (categoryId: CategoryId) => {
    setSelectedCategory(categoryId);
    setViewMode('dice');
    setActiveCard(null);
    setIsRolling(false);
  };

  const rollDice = () => {
    setIsRolling(true);
    setActiveCard(null);
    
    setTimeout(() => {
      const categoryActivities = getActivitiesByCategory(selectedCategory);
      const randomActivity = categoryActivities[Math.floor(Math.random() * categoryActivities.length)];
      setActiveCard(randomActivity);
      setIsRolling(false);
    }, 1000);
  };

  const handleComplete = () => {
    if (activeCard) {
      addHistory(activeCard.id);
      setActiveCard(null);
      setViewMode('grid');
    }
  };

  const currentCatData = CATEGORIES.find(c => c.id === selectedCategory);

  return (
    <div className="p-6 pb-24 max-w-lg mx-auto flex flex-col h-full">
      <header className="mb-6 mt-4 pt-4 flex items-center gap-3">
        {viewMode === 'dice' && (
          <button 
            onClick={() => setViewMode('grid')}
            className="p-2 -ml-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            <ArrowLeft size={24} />
          </button>
        )}
        <h1 className="text-2xl font-bold">{viewMode === 'grid' ? t('dice') : t(selectedCategory as any)}</h1>
      </header>

      {viewMode === 'grid' ? (
        <div className="grid grid-cols-2 gap-4 flex-1 content-start">
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => openDice(cat.id)}
              className={`aspect-square rounded-3xl bg-gradient-to-br ${cat.color} flex flex-col items-center justify-center p-4 text-white shadow-md transform hover:scale-105 active:scale-95 transition-all outline-none`}
            >
              <div className="text-5xl mb-3 drop-shadow-sm">{cat.icon}</div>
              <span className="font-bold text-lg leading-tight text-center drop-shadow-sm">{t(cat.id as any)}</span>
            </button>
          ))}
        </div>
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center relative">
          <AnimatePresence mode="wait">
            {!activeCard && !isRolling && (
              <motion.div
                key="button"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="flex flex-col items-center"
              >
                <button 
                  onClick={rollDice}
                  className={`w-48 h-48 rounded-[2rem] bg-gradient-to-br ${currentCatData?.color} shadow-lg shadow-${currentCatData?.color.split(' ')[1]}/30 flex flex-col items-center justify-center text-white transform hover:scale-105 transition-transform active:scale-95`}
                >
                  <div className="text-6xl mb-3">{currentCatData?.icon}</div>
                  <span className="font-bold text-xl">{t('roll_dice')}</span>
                </button>
              </motion.div>
            )}

            {isRolling && (
              <motion.div
                 key="rolling"
                 animate={{ rotate: [0, 90, 180, 270, 360], scale: [1, 1.2, 1] }}
                 transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                 className={`w-40 h-40 rounded-[2rem] bg-gradient-to-br ${currentCatData?.color} flex items-center justify-center text-white text-6xl shadow-lg`}
              >
                {currentCatData?.icon}
              </motion.div>
            )}

            {activeCard && !isRolling && (
              <motion.div
                 key="card"
                 initial={{ opacity: 0, y: 50, rotateX: -20 }}
                 animate={{ opacity: 1, y: 0, rotateX: 0 }}
                 className="w-full bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-xl border border-gray-100 dark:border-gray-700 max-w-sm"
                 style={{ transformPerspective: 1000 }}
              >
                 <div className="flex justify-between items-start mb-8">
                   <div className="px-4 py-1.5 rounded-full bg-gray-100 dark:bg-gray-700 text-sm font-semibold capitalize flex items-center gap-2">
                     <span className="text-lg">{currentCatData?.icon}</span> {t(activeCard.categoryId as any)}
                   </div>
                   <button 
                     onClick={() => toggleFavorite(activeCard.id)}
                     className={`p-3 rounded-full transition-colors ${state.favorites.includes(activeCard.id) ? 'bg-pink-100 dark:bg-pink-900/40 text-pink-500' : 'bg-gray-50 dark:bg-gray-700 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300'}`}
                   >
                     <Heart size={22} fill={state.favorites.includes(activeCard.id) ? "currentColor" : "none"} />
                   </button>
                 </div>
                 
                 <p className="text-2xl font-medium text-center mb-10 leading-relaxed text-gray-800 dark:text-gray-100 min-h-[120px] flex items-center justify-center">
                   {activeCard.content[state.language]}
                 </p>

                 <div className="flex gap-3">
                   <button 
                     onClick={rollDice}
                     className="flex-1 py-4 px-4 rounded-2xl bg-gray-100 dark:bg-gray-700 font-medium flex items-center justify-center gap-2 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                     aria-label="Reroll"
                   >
                     <RefreshCw size={20} />
                   </button>
                   <button 
                     onClick={handleComplete}
                     className="flex-[3] py-4 px-4 rounded-2xl bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity text-lg"
                   >
                     <Check size={20} /> {t('complete')}
                   </button>
                 </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}

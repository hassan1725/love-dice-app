import React, { useState } from 'react';
import { Home, Dices, Target, Heart, User } from 'lucide-react';
import { useAppState } from '../contexts/AppStateContext';
import { getTranslation } from '../lib/i18n';

// Views
import HomeView from './views/HomeView';
import DiceView from './views/DiceView';
import ChallengesView from './views/ChallengesView';
import FavoritesView from './views/FavoritesView';
import ProfileView from './views/ProfileView';

export default function Layout() {
  const [activeTab, setActiveTab] = useState('home');
  const { state } = useAppState();
  const t = (key: any) => getTranslation(state.language, key);

  const tabs = [
    { id: 'home', icon: <Home size={24} />, label: t('home'), component: <HomeView /> },
    { id: 'dice', icon: <Dices size={24} />, label: t('dice'), component: <DiceView /> },
    { id: 'challenges', icon: <Target size={24} />, label: t('challenges'), component: <ChallengesView /> },
    { id: 'favorites', icon: <Heart size={24} />, label: t('favorites'), component: <FavoritesView /> },
    { id: 'profile', icon: <User size={24} />, label: t('profile'), component: <ProfileView /> },
  ];

  return (
    <div className="flex flex-col h-[100dvh] bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 font-sans transition-colors duration-300">
      
      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto pb-20">
        {tabs.find(tab => tab.id === activeTab)?.component}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 h-16 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-t border-gray-200 dark:border-gray-800 flex justify-around items-center px-2 z-50">
        {tabs.map(tab => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center justify-center w-full h-full space-y-1 transition-all ${
                isActive ? 'text-pink-600 dark:text-pink-400' : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100'
              }`}
            >
              <div className={`${isActive ? 'scale-110' : 'scale-100'} transition-transform`}>
                {tab.icon}
              </div>
              <span className="text-[10px] font-medium">{tab.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}

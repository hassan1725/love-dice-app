import React from 'react';
import { useAppState } from '../../contexts/AppStateContext';
import { getTranslation } from '../../lib/i18n';
import { Moon, Sun, Languages, Trophy, BookOpen } from 'lucide-react';

export default function ProfileView() {
  const { state, setLanguage, setTheme } = useAppState();
  const t = (key: any) => getTranslation(state.language, key);

  return (
    <div className="p-6 pb-24 max-w-lg mx-auto">
      <header className="mb-8 mt-4 pt-4 text-center">
        <div className="w-24 h-24 mx-auto bg-gradient-to-tr from-pink-400 to-purple-500 rounded-full mb-4 flex items-center justify-center text-white text-3xl shadow-lg border-4 border-white dark:border-gray-900">
           💑
        </div>
        <h1 className="text-2xl font-bold">{t('profile')}</h1>
      </header>
      
      {/* Settings */}
      <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 mb-6">
        <h3 className="font-bold mb-4">{t('settings')}</h3>
        
        <div className="flex items-center justify-between py-3 border-b border-gray-100 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-500">
              <Languages size={16} />
            </div>
            <span className="font-medium">{t('language')}</span>
          </div>
          <select 
            value={state.language}
            onChange={(e) => setLanguage(e.target.value as any)}
            className="bg-gray-50 dark:bg-gray-700 border-none rounded-lg text-sm p-2 outline-none cursor-pointer"
          >
            <option value="en">English</option>
            <option value="fa">فارسی</option>
            <option value="ar">العربية</option>
          </select>
        </div>

        <div className="flex items-center justify-between py-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center text-purple-500">
              {state.theme === 'dark' ? <Moon size={16} /> : <Sun size={16} />}
            </div>
            <span className="font-medium">{t('dark_mode')}</span>
          </div>
          <button 
            onClick={() => setTheme(state.theme === 'dark' ? 'light' : 'dark')}
            className={`w-12 h-6 rounded-full transition-colors relative ${state.theme === 'dark' ? 'bg-purple-500' : 'bg-gray-200'}`}
          >
            <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${state.theme === 'dark' ? 'left-7' : 'left-1'}`} />
          </button>
        </div>
      </div>

      {/* Achievements Section */}
      <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 mb-6">
         <h3 className="font-bold mb-4 flex items-center gap-2"><Trophy size={18} className="text-yellow-500" /> {t('achievements')}</h3>
         <div className="grid grid-cols-2 gap-3">
           {['Romantic Master', 'Communication Expert', 'Challenge Champion', 'Relationship Hero'].map((badge, idx) => (
             <div key={idx} className="flex flex-col items-center p-3 rounded-2xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all cursor-pointer">
               <div className="w-12 h-12 rounded-full bg-gradient-to-br from-yellow-300 to-yellow-500 mb-2 flex items-center justify-center text-white shadow-sm">
                 <Trophy size={20} />
               </div>
               <span className="text-[10px] font-bold text-center uppercase leading-tight">{badge}</span>
             </div>
           ))}
         </div>
      </div>

      {/* Educational Section */}
      <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
         <h3 className="font-bold mb-4 flex items-center gap-2"><BookOpen size={18} className="text-teal-500" /> {t('educational')}</h3>
         <div className="space-y-3">
           {['Active Listening Guide', 'Understanding Love Languages', 'Building Trust Everyday'].map((article, idx) => (
             <div key={idx} className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-900 cursor-pointer transition-colors">
               <div className="w-10 h-10 rounded-lg bg-teal-100 dark:bg-teal-900/40 flex items-center justify-center text-teal-600 dark:text-teal-400 shrink-0">
                  <BookOpen size={18} />
               </div>
               <div>
                  <h4 className="font-medium text-sm">{article}</h4>
                  <p className="text-[11px] text-gray-500">3 min read</p>
               </div>
             </div>
           ))}
         </div>
      </div>

    </div>
  );
}

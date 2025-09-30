
import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Language } from '../types';

const LanguageSwitcher: React.FC = () => {
  const { language, setLanguage } = useLanguage();

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);
  };

  return (
    <div className="flex items-center space-x-1 bg-gray-100 rounded-full p-1">
      <button
        onClick={() => handleLanguageChange('pl')}
        className={`px-3 py-1 text-sm font-semibold rounded-full transition-colors duration-300 ${
          language === 'pl' ? 'bg-crimson-700 text-white' : 'text-gray-600 hover:bg-gray-200'
        }`}
      >
        PL
      </button>
      <div className="w-px h-4 bg-gray-300"></div>
      <button
        onClick={() => handleLanguageChange('en')}
        className={`px-3 py-1 text-sm font-semibold rounded-full transition-colors duration-300 ${
          language === 'en' ? 'bg-crimson-700 text-white' : 'text-gray-600 hover:bg-gray-200'
        }`}
      >
        EN
      </button>
    </div>
  );
};

export default LanguageSwitcher;
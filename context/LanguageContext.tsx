
import React, { createContext, useState, useContext, useEffect, ReactNode } from 'react';
import { Language } from '../types';
import { TEXTS } from '../constants';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: typeof TEXTS.pl;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>(() => {
    try {
      const savedLang = window.localStorage.getItem('language');
      return (savedLang === 'pl' || savedLang === 'en') ? savedLang : 'pl';
    } catch (error) {
      return 'pl';
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem('language', language);
    } catch (error) {
      console.error("Could not save language to localStorage:", error);
    }
  }, [language]);

  const t = TEXTS[language];

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import type { Translations } from '@/types';
import enData from '@/public/translations/en.json';
import frData from '@/public/translations/fr.json';

type Language = 'en' | 'fr';

const BUNDLED_TRANSLATIONS: Record<Language, Translations> = {
  en: enData as Translations,
  fr: frData as Translations,
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => Promise<void>;
  translations: Translations | null;
  loading: boolean;
  languageNotice: 'recovered' | null;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

interface LanguageProviderProps {
  children: React.ReactNode;
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>('en');
  const [languageNotice, setLanguageNotice] = useState<'recovered' | null>(null);

  const setLanguage = async (lang: Language) => {
    if (!BUNDLED_TRANSLATIONS[lang]) {
      setLanguageNotice('recovered');
      return;
    }
    setLanguageState(lang);
    setLanguageNotice(null);
    try {
      localStorage.setItem('portfolio-language', lang);
    } catch {
      // Ignore storage failures in restricted browsing modes.
    }
  };

  useEffect(() => {
    let active = true;
    const syncSavedLanguage = async () => {
      await Promise.resolve();
      if (!active) return;
      try {
        const savedLanguage = localStorage.getItem('portfolio-language');
        if (savedLanguage === 'fr' || savedLanguage === 'en') {
          setLanguageState(savedLanguage);
          return;
        }
        if (savedLanguage) {
          localStorage.setItem('portfolio-language', 'en');
          setLanguageState('en');
          setLanguageNotice('recovered');
        }
      } catch {
        // Fall back silently to bundled English translations.
      }
    };

    void syncSavedLanguage();
    return () => {
      active = false;
    };
  }, []);

  const value: LanguageContextType = {
    language,
    setLanguage,
    translations: BUNDLED_TRANSLATIONS[language],
    loading: false,
    languageNotice,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

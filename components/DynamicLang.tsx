'use client';

import { useEffect } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';

const DOCUMENT_TITLES = {
  en: 'Xavier Pelchat - Full-Stack Developer | Web, Mobile & Applied AI',
  fr: 'Xavier Pelchat — Développeur Full-Stack | Web, Mobile et IA appliquée',
} as const;

const DynamicLang: React.FC = () => {
  const { language } = useLanguage();

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = DOCUMENT_TITLES[language];
  }, [language]);

  return null;
};

export default DynamicLang;

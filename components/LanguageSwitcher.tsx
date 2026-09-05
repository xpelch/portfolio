'use client';

import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { recordJourneyEvent } from '@/lib/journey-events';

const LanguageSwitcher: React.FC = () => {
  const { language, setLanguage } = useLanguage();

  return (
    <div
      className="atelier-language"
      data-proof="language-switcher"
    >
      <div className="atelier-language-options">
        {(['en', 'fr'] as const).map((code) => (
          <button
            key={code}
            type="button"
            onClick={() => {
              recordJourneyEvent('language_switch', code);
              setLanguage(code);
            }}
            className="atelier-language-option"
            aria-pressed={language === code}
            aria-label={code === 'en' ? 'Switch to English' : 'Passer au français'}
          >
            {code.toUpperCase()}
          </button>
        ))}
      </div>
    </div>
  );
};

export default LanguageSwitcher;

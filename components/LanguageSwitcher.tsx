'use client';

import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { recordJourneyEvent } from '@/lib/journey-events';

const LanguageSwitcher: React.FC = () => {
  const { language, setLanguage } = useLanguage();

  return (
    <div
      className="inline-flex shrink-0"
      data-proof="language-switcher"
    >
      <div className="mono-copy flex overflow-hidden rounded-md border border-border bg-surface-200/90 text-xs">
        {(['en', 'fr'] as const).map((code) => (
          <button
            key={code}
            type="button"
            onClick={() => {
              recordJourneyEvent('language_switch', code);
              setLanguage(code);
            }}
            className={`inline-flex min-h-11 min-w-11 items-center justify-center px-3 py-2 transition md:min-h-9 md:min-w-9 md:px-2.5 md:py-1.5 ${
              language === code
                ? 'bg-secondary-300 font-semibold text-surface-100'
                : 'text-text-secondary hover:bg-surface-300 hover:text-on-surface'
            }`}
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

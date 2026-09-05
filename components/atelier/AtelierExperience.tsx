'use client';

import LanguageSwitcher from '@/components/LanguageSwitcher';
import type { MouseEvent, ReactNode, RefObject } from 'react';
import type { Translations } from '@/types';
import { ArrowIcon } from '@/components/home/HomePrimitives';

type AtelierExperienceProps = {
  translations: Translations;
  commandTriggerRef: RefObject<HTMLButtonElement | null>;
  onOpenCommandDeck: () => void;
  visitCount: number | null;
  notice?: ReactNode;
  utilities?: ReactNode;
  desk: ReactNode;
  library: ReactNode;
  contact: ReactNode;
  onNavigate?: (id: string) => void;
};

export function AtelierExperience({ translations, commandTriggerRef, onOpenCommandDeck, visitCount, notice, utilities, desk, library, contact, onNavigate }: AtelierExperienceProps) {
  const { general, home, atelier } = translations;
  const navigate = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    if (!onNavigate || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigate(id);
  };

  return (
    <div className="atelier">
      <a className="atelier-skip" href="#projects" onClick={(event) => navigate(event, 'projects')}>{atelier.skipToWork}</a>
      <header className="atelier-header">
      <nav className="atelier-index" data-atelier-index aria-label={atelier.indexLabel}>
        <a className="atelier-index-home" href="#top" aria-label={home.backToTop} onClick={(event) => navigate(event, 'top')}>~/</a>
        <a href="#projects" onClick={(event) => navigate(event, 'projects')}>{home.nav.projects}</a>
        <a href="#experience" onClick={(event) => navigate(event, 'experience')}>{home.nav.experience}</a>
        <a href="#contact" onClick={(event) => navigate(event, 'contact')}>{general.navigation.contact}</a>
        <button ref={commandTriggerRef} onClick={onOpenCommandDeck} type="button" aria-label={home.commandTriggerLabel} data-proof="command-deck-trigger">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 6h14M5 12h14M5 18h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
        </button>
      </nav>
      <div className="atelier-preferences">{utilities}<LanguageSwitcher /></div>
      </header>
      {notice && <div className="atelier-notice">{notice}</div>}
      <section id="top" className="atelier-arrival" aria-labelledby="atelier-name">
        <div className="atelier-welcome">
          <div className="atelier-welcome-identity">
          <p className="atelier-welcome-greeting">{atelier.welcome}</p>
          <h1 id="atelier-name">{general.name}</h1>
          <p className="atelier-role">{general.role}</p>
          <p className="atelier-headline">{general.headline}</p>
          </div>
          <div className="atelier-welcome-message">
          <p className="atelier-welcome-note">{atelier.welcomeNote}</p>
          <a className="atelier-enter" href="#projects" onClick={(event) => navigate(event, 'projects')}>{general.buttons.viewProjects}<ArrowIcon /></a>
          <span className="atelier-note-location">{general.location}</span>
          </div>
        </div>
        <a className="atelier-scroll" href="#projects" onClick={(event) => navigate(event, 'projects')}><span>{atelier.scrollInvitation}</span><ArrowIcon /></a>
        <span className="atelier-visit" data-proof="visit-counter" aria-label={`${home.visitTitle}: ${visitCount ?? 1}`} title={home.visitTitle}>{home.visitLabel} {String(visitCount ?? 1).padStart(2, '0')}</span>
      </section>
      <div className="atelier-scene atelier-desk-scene" data-atelier-scene="desk">
        <div className="atelier-scene-content atelier-desk-content">{desk}</div>
      </div>
      <div className="atelier-scene atelier-library-scene" data-atelier-scene="library">
        <div className="atelier-scene-content atelier-library-content">{library}</div>
        <div className="atelier-scene-content atelier-contact-content">{contact}</div>
      </div>
    </div>
  );
}

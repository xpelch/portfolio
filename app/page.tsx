'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { CommandDeck, type CommandDeckItem } from '@/components/home/CommandDeck';
import {
  languageRecoveryButtonClassName,
  languageRecoveryNoticeClassName,
} from '@/components/home/homeClassNames';
import LoadingSpinner from '@/components/ui/LoadingSpinner';

import { useVisitCounter } from '@/hooks/useVisitCounter';
import { recordJourneyEvent } from '@/lib/journey-events';
import { AtelierExperience } from '@/components/atelier/AtelierExperience';
import './atelier.css';
import { AtelierProjects } from '@/components/atelier/AtelierProjects';
import { AtelierLibrary } from '@/components/atelier/AtelierLibrary';
import { AtelierContact } from '@/components/atelier/AtelierContact';
import { AtelierObjects, AtelierSoundToggle } from '@/components/atelier/AtelierObjects';
import { useAtelierSound } from '@/components/atelier/useAtelierSound';
import './atelier-projects.css';
import './atelier-library.css';
import './atelier-command.css';

export default function Home() {
  const { translations, loading, language, setLanguage, languageNotice } = useLanguage();
  const [activeProject, setActiveProject] = useState<number | null>(null);
  const sound = useAtelierSound();
  const [commandOpen, setCommandOpen] = useState(false);
  const commandTriggerRef = useRef<HTMLButtonElement | null>(null);
  const initialAnchorHandled = useRef(false);
  const visitCount = useVisitCounter();

  useEffect(() => {
    if (loading || !translations || initialAnchorHandled.current) return;
    initialAnchorHandled.current = true;
    const destination = document.getElementById(window.location.hash.slice(1));
    if (!destination) return;
    destination.tabIndex = -1;
    destination.focus({ preventScroll: true });
    destination.scrollIntoView({ behavior: 'instant', block: 'start' });
  }, [loading, translations]);


  const openCommandDeck = useCallback(() => {
    setCommandOpen(true);
  }, []);

  const closeCommandDeck = useCallback(() => {
    setCommandOpen(false);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (activeProject !== null) return;
      const target = event.target as HTMLElement | null;
      const isTextEntry =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.tagName === 'SELECT' ||
        target?.isContentEditable;

      if (event.key === 'Escape' && commandOpen) {
        closeCommandDeck();
        return;
      }

      if (event.key === '/' && !event.altKey && !event.ctrlKey && !event.metaKey && !isTextEntry) {
        event.preventDefault();
        openCommandDeck();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeProject, commandOpen, closeCommandDeck, openCommandDeck]);

  if (loading || !translations) {
    return <LoadingSpinner />;
  }

  const { general, home } = translations;
  const isFrench = language === 'fr';
  const scrollToSection = (id: string) => {
    if (window.location.hash !== `#${id}`) window.history.pushState(null, '', `#${id}`);
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
    const destination = document.getElementById(id);
    if (!destination) return;
    destination.tabIndex = -1;
    destination.focus({ preventScroll: true });
    destination.scrollIntoView({ behavior, block: 'start' });
  };
  const commandItems: CommandDeckItem[] = [
    {
      key: 'work',
      label: home.commandWorkLabel,
      meta: '#projects',
      action: () => scrollToSection('projects'),
    },
    {
      key: 'contact',
      label: home.commandContactLabel,
      meta: 'mailto',
      action: () => {
        recordJourneyEvent('contact_click', 'command-deck');
        window.location.href = `mailto:${general.socials.email}`;
      },
    },
    {
      key: 'operator',
      label: home.commandOperatorLabel,
      meta: '#about',
      action: () => scrollToSection('about'),
    },
    {
      key: 'github',
      label: 'GitHub',
      meta: 'external',
      action: () => {
        recordJourneyEvent('external_profile_click', 'github');
        window.open(general.socials.github, '_blank', 'noopener,noreferrer');
      },
    },
    {
      key: 'linkedin',
      label: 'LinkedIn',
      meta: 'external',
      action: () => {
        recordJourneyEvent('external_profile_click', 'linkedin');
        window.open(general.socials.linkedin, '_blank', 'noopener,noreferrer');
      },
    },
    {
      key: 'language',
      label: home.commandLanguageLabel,
      meta: isFrench ? 'EN' : 'FR',
      action: () => {
        const nextLanguage = isFrench ? 'en' : 'fr';
        recordJourneyEvent('language_switch', nextLanguage);
        setLanguage(nextLanguage);
      },
    },
  ];

  return (
    <main>
      <AtelierExperience
        translations={translations}
        commandTriggerRef={commandTriggerRef}
        onOpenCommandDeck={openCommandDeck}
        visitCount={visitCount}
        utilities={<AtelierSoundToggle copy={translations.atelier} enabled={sound.enabled} unavailable={sound.unavailable} onToggle={sound.toggleSound} />}
        onNavigate={scrollToSection}
        notice={languageNotice === 'recovered' && (
          <div
            role="status"
            data-proof="language-recovery"
            className={languageRecoveryNoticeClassName}
          >
            <div>
              <p className="mono-copy text-xs tracking-[0.14em] text-secondary-300">{home.languageRecoveryTitle}</p>
              <p className="mt-2 max-w-2xl leading-6">{home.languageRecoveryBody}</p>
            </div>
            <button
              type="button"
              data-proof="language-recovery-action"
              className={languageRecoveryButtonClassName}
              onClick={() => { void setLanguage(isFrench ? 'en' : 'fr'); }}
            >
              {home.languageRecoveryAction}
            </button>
          </div>
        )}
        desk={<>
          <AtelierProjects
            translations={translations}
            activeProject={activeProject}
            onOpenProject={(index) => { sound.playPaper(); setActiveProject(index); }}
            onCloseProject={() => setActiveProject(null)}
            onNavigate={scrollToSection}
            onToggleLanguage={() => {
              const next = isFrench ? 'en' : 'fr';
              recordJourneyEvent('language_switch', next);
              void setLanguage(next);
            }}
          />
          <AtelierObjects copy={translations.atelier} onOpenNotebook={openCommandDeck} onPaperSound={sound.playPaper} onLampSound={sound.playLamp} />
        </>}
        library={<AtelierLibrary translations={translations} />}
        contact={<AtelierContact translations={translations} />}
      />
      <CommandDeck
        open={commandOpen}
        onClose={closeCommandDeck}
        title={home.commandTitle}
        status={home.commandStatus}
        closeLabel={home.commandCloseLabel}
        commands={commandItems}
      />
    </main>
  );
}

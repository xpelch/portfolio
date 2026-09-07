'use client';

import Image from 'next/image';
import { useEffect, useRef, useState, type RefObject } from 'react';
import type { Translations } from '@/types';
import { ArrowIcon, ExternalIcon, LocationIcon } from '@/components/home/HomePrimitives';
import {
  commandTriggerClassName,
  heroPrimaryLinkClassName,
  heroProfileLinkClassName,
  heroSecondaryLinkClassName,
  heroSectionClassName,
  heroTitleClassName,
} from '@/components/home/homeClassNames';
import { recordJourneyEvent } from '@/lib/journey-events';

type HeroSectionProps = {
  translations: Translations;
  visitCount: number | null;
  terminalText: string;
  commandTriggerRef: RefObject<HTMLButtonElement | null>;
  onOpenCommandDeck: () => void;
};

export function HeroSection({
  translations,
  visitCount,
  terminalText,
  commandTriggerRef,
  onOpenCommandDeck,
}: HeroSectionProps) {
  const { general, home } = translations;
  const proofPoints = general.proofPoints ?? [];
  const sceneRef = useRef<HTMLDivElement>(null);
  const [sceneVisible, setSceneVisible] = useState(false);

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setSceneVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.3 });
    observer.observe(scene);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="top" className={heroSectionClassName}>
      <div className="min-w-0 space-y-6 sm:space-y-7">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-secondary-300">
          <div className="flex items-center gap-2">
            <LocationIcon />
            <span className="mono-copy text-xs text-text-secondary">{general.location}</span>
          </div>
          <span className="hidden h-px w-8 bg-border sm:block" />
          <span className="mono-copy text-xs text-text-secondary">{general.availability ?? 'Remote'}</span>
        </div>
        <div className="space-y-5 sm:space-y-7">
          <h1 className={heroTitleClassName}>
            {general.name}
          </h1>
          <div className="space-y-4 sm:space-y-5">
            <p className="text-lg font-medium leading-tight text-secondary-300 sm:text-xl">
              {general.role}
            </p>
            <p className="max-w-xl text-xl leading-snug text-on-surface sm:text-2xl">
              {general.headline}
            </p>
            <p className="max-w-xl text-base leading-7 text-text-secondary">{home.sub}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
          <a
            href="#projects"
            className={heroPrimaryLinkClassName}
          >
            {general.buttons.viewProjects}
            <ArrowIcon />
          </a>
          <a
            href={`mailto:${general.socials.email}`}
            className={heroSecondaryLinkClassName}
            onClick={() => recordJourneyEvent('contact_click', 'hero')}
          >
            {general.buttons.emailMe}
            <ArrowIcon />
          </a>
          <a
            href={general.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className={heroProfileLinkClassName}
            onClick={() => recordJourneyEvent('external_profile_click', 'github')}
          >
            GitHub
            <ExternalIcon />
          </a>
        </div>

        <div className="hero-proof grid max-w-2xl gap-4 border-t border-border pt-5 sm:grid-cols-3">
          {proofPoints.map((point) => (
            <div key={point.label}>
              <p className="mono-copy text-[0.68rem] tracking-[0.12em] text-text-muted">{point.label}</p>
              <p className="mt-2 text-sm text-on-background">{point.value}</p>
            </div>
          ))}
        </div>

        <p className="handwritten max-w-sm rotate-[-2deg] text-xl leading-7 text-secondary-300">
          {home.intro}
        </p>
      </div>

      <div className="workspace-composition relative mx-auto w-full max-w-xl px-3 pb-3 sm:px-5 lg:mr-0">
        <div className="relative overflow-visible">
          <div ref={sceneRef} className="workspace-scene" data-visible={sceneVisible}>
            <div className="workspace-model">
              <Image
                src="/images/developer-atelier.png"
                alt=""
                width={1254}
                height={1254}
                priority
                sizes="(min-width: 1024px) 480px, (min-width: 640px) 540px, 90vw"
                className="aspect-square w-full object-contain"
              />
              <span className="workspace-steam" aria-hidden="true"><i /><i /><i /></span>
            </div>
          </div>
          <div className="workspace-note absolute -right-1 bottom-2 z-20 w-36 rotate-[-3deg] bg-secondary-300 p-4 text-surface-100 sm:-right-3 sm:w-40">
            <p className="handwritten text-2xl leading-tight">{home.note[0]}</p>
            <ul className="mono-copy mt-2 space-y-1 text-sm">
              {home.note.slice(1).map((item) => (
                <li key={item} className="whitespace-nowrap">&gt; {item}</li>
              ))}
            </ul>
          </div>
          <div
            className="workspace-stamp absolute -left-1 bottom-14 z-20 rotate-[-6deg] border border-secondary-300/55 bg-surface-100 px-3 py-2 sm:-left-3"
            aria-label={`${home.visitTitle}: ${visitCount ?? 1}`}
            data-proof="visit-counter"
            title={home.visitTitle}
          >
            <span className="mono-copy block text-[0.58rem] uppercase tracking-[0.16em] text-text-muted">{home.visitLabel}</span>
            <span className="serif-display block text-2xl leading-none text-secondary-300">
              {String(visitCount ?? 1).padStart(2, '0')}
            </span>
          </div>
        </div>

        <button
          ref={commandTriggerRef}
          type="button"
          onClick={onOpenCommandDeck}
          className={commandTriggerClassName}
          aria-label={home.commandTriggerLabel}
          data-proof="command-deck-trigger"
        >
          <span className="min-w-0 flex-1 overflow-hidden whitespace-nowrap" aria-hidden="true">{terminalText}</span>
          <kbd className="flex h-6 w-6 shrink-0 items-center justify-center rounded border border-border text-text-muted" aria-hidden="true">/</kbd>
        </button>
      </div>
    </section>
  );
}

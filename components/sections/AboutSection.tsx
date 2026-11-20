'use client';

import Image from 'next/image';
import type { Translations } from '@/types';
import { ExternalIcon, SectionLabel } from '@/components/home/HomePrimitives';

export function AboutSection({ translations }: { translations: Translations }) {
  const { general, home, education } = translations;
  const primaryEducation = education[0];
  const operator = general.operatorSignal;

  return (
    <section id="about" data-section className="grid gap-12 py-16 lg:grid-cols-[0.8fr_1.2fr]">
      <figure className="portrait-figure relative mx-auto w-full max-w-sm self-start lg:sticky lg:top-24 lg:mx-0">
        <div className="absolute left-10 top-0 z-10 h-8 w-28 -rotate-3 bg-on-surface/18" />
        <div className="portrait-print rotate-[-3deg] p-3 pb-5 sm:p-4 sm:pb-6">
          <Image
            src="/images/profile-shoreline.jpg"
            alt={
              home.portraitAlt ??
              'Xavier Pelchat standing by a rocky shoreline in Quebec'
            }
            width={520}
            height={620}
            sizes="(min-width: 1024px) 380px, 90vw"
            className="aspect-[4/5] w-full object-cover object-center"
          />
          <figcaption className="handwritten mt-5 text-center text-lg leading-7">
            {home.portraitCaption ?? 'reset. focus. ship.'}
          </figcaption>
        </div>
      </figure>

      <div className="space-y-8">
        <SectionLabel>{general.sections.about}</SectionLabel>
        <h2 className="serif-display max-w-2xl text-3xl font-normal leading-snug text-on-surface sm:text-4xl">
          {home.aboutHand}
        </h2>
        <div className="grid gap-5 text-base leading-7 text-text-secondary md:grid-cols-2">
          {general.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        {primaryEducation && (
          <div className="border-y border-border py-6">
            <div className="grid gap-5 sm:grid-cols-[9rem_1fr]">
              <div>
                <SectionLabel>{general.sections.education}</SectionLabel>
                <p className="mono-copy mt-3 text-xs text-text-muted">
                  {primaryEducation.startDate} — {primaryEducation.endDate}
                </p>
              </div>
              <div>
                <a
                  href={primaryEducation.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-lg font-semibold text-on-surface transition-colors hover:text-secondary-300"
                >
                  {primaryEducation.degree} · {primaryEducation.subject}
                  <ExternalIcon />
                </a>
                <p className="mt-1 text-secondary-300">{primaryEducation.university}</p>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-text-secondary">
                  {primaryEducation.description}
                </p>
              </div>
            </div>
          </div>
        )}

        {operator && (
          <div className="border-y border-border py-6">
            <div className="space-y-5">
              <div className="max-w-2xl">
                <h3 className="mono-copy text-sm text-secondary-300">{operator.title}</h3>
                <p className="mt-2 text-sm leading-6 text-text-secondary">{operator.description}</p>
              </div>
              <ol className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
                {operator.steps.map((step, index) => (
                  <li
                    key={step}
                    className={`min-w-0 rounded border border-border bg-surface-200/50 px-3 py-3 ${
                      index === operator.steps.length - 1 &&
                      operator.steps.length % 2 === 1
                        ? 'col-span-2 sm:col-span-1'
                        : ''
                    }`}
                  >
                    <span className="mono-copy block text-[0.68rem] text-secondary-300">
                      0{index + 1}
                    </span>
                    <span className="mt-2 block text-sm font-medium leading-5 text-on-surface">
                      {step}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

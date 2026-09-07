'use client';

import type { Translations } from '@/types';
import { FooterLinks } from '@/components/home/FooterLinks';
import { ArrowIcon, MailIcon } from '@/components/home/HomePrimitives';
import { contactPrimaryLinkClassName } from '@/components/home/homeClassNames';
import { recordJourneyEvent } from '@/lib/journey-events';

export function ContactSection({ translations }: { translations: Translations }) {
  const { home, cta } = translations;

  return (
    <section id="contact" data-section className="border-t border-border pb-24 pt-16">
      <div className="contact-letter relative grid gap-10 rounded p-6 sm:p-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16 lg:p-14">
        <h2 className="serif-display max-w-xl text-3xl leading-tight sm:text-4xl lg:text-5xl">{home.contactTitle}</h2>
        <div className="flex flex-col items-start gap-6 lg:border-l lg:border-current/20 lg:pl-12">
          <span className="letter-stamp flex h-12 w-12 items-center justify-center border border-dashed border-current/40" aria-hidden="true">
            <MailIcon />
          </span>
          <p className="max-w-md text-base leading-7">{home.contactBody}</p>
          <a
            href={`mailto:${cta.email}`}
            className={contactPrimaryLinkClassName}
            onClick={() => recordJourneyEvent('contact_click', 'contact-section')}
          >
            {cta.buttonText}
            <ArrowIcon />
          </a>
          <span className="break-all text-sm">{cta.email}</span>
        </div>
      </div>
      <div className="mt-12 flex flex-wrap items-end justify-between gap-8">
        <a href="#top" className="footer-signature serif-display inline-flex items-center gap-3 text-xl" aria-label={home.backToTop}>
          {translations.general.name}
          <ArrowIcon className="h-4 w-4 -rotate-90 text-secondary-300" />
        </a>
        <FooterLinks translations={translations} />
      </div>
    </section>
  );
}

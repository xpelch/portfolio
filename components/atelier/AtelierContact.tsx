'use client';

import type { Translations } from '@/types';
import { ArrowIcon, ExternalIcon, MailIcon } from '@/components/home/HomePrimitives';
import { recordJourneyEvent } from '@/lib/journey-events';

export function AtelierContact({ translations }: { translations: Translations }) {
  const { general, home, atelier, cta } = translations;

  return (
    <section id="contact" data-section className="atelier-correspondence" aria-labelledby="atelier-contact-title">
      <div className="atelier-letter">
        <p className="atelier-letter-postmark">{general.location}<br />{general.availability ?? 'Remote'}</p>
        <p className="atelier-book-caption">{atelier.contactLabel}</p>
        <h2 id="atelier-contact-title">{home.contactTitle}</h2>
        <p className="atelier-letter-note">{atelier.contactNote}</p>
        <p>{home.contactBody}</p>
        <a className="atelier-letter-send" href={`mailto:${cta.email}`} onClick={() => recordJourneyEvent('contact_click', 'contact-section')}>{cta.buttonText}<ArrowIcon /></a>
        <p className="atelier-letter-signature">{general.name}</p>
        <footer className="atelier-letter-footer">
          <p className="atelier-book-caption">{home.footerLinksLabel}</p>
          <div className="atelier-letter-links">
            <a href={general.socials.github} target="_blank" rel="noopener noreferrer" onClick={() => recordJourneyEvent('external_profile_click', 'github-footer')}>GitHub<ExternalIcon /></a>
            <a href={general.socials.linkedin} target="_blank" rel="noopener noreferrer" onClick={() => recordJourneyEvent('external_profile_click', 'linkedin-footer')}>LinkedIn<ExternalIcon /></a>
            <a href={`mailto:${general.socials.email}`} aria-label={home.footerEmailLabel} title={home.footerEmailTitle} onClick={() => recordJourneyEvent('contact_click', 'footer')}><MailIcon />{home.footerEmailTitle}</a>
          </div>
        </footer>
      </div>
    </section>
  );
}

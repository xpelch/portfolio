import { recordJourneyEvent } from '@/lib/journey-events';
import type { Translations } from '@/types';
import {
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  SectionLabel,
} from './HomePrimitives';
import { footerLinkClassName } from './homeClassNames';

export function FooterLinks({ translations }: { translations: Translations }) {
  const { home, general } = translations;
  const socials = general.socials;

  return (
    <div className="md:justify-self-end">
      <SectionLabel>{home.footerLinksLabel}</SectionLabel>
      <div className="mt-4 flex flex-wrap gap-3">
        <a
          className={footerLinkClassName}
          href={socials.github}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => recordJourneyEvent('external_profile_click', 'github-footer')}
          aria-label="GitHub"
          title="GitHub"
        >
          <GitHubIcon />
        </a>
        <a
          className={footerLinkClassName}
          href={socials.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => recordJourneyEvent('external_profile_click', 'linkedin-footer')}
          aria-label="LinkedIn"
          title="LinkedIn"
        >
          <LinkedInIcon />
        </a>
        <a
          className={footerLinkClassName}
          href={`mailto:${socials.email}`}
          onClick={() => recordJourneyEvent('contact_click', 'footer')}
          aria-label={home.footerEmailLabel}
          title={home.footerEmailTitle}
        >
          <MailIcon />
        </a>
      </div>
    </div>
  );
}

'use client';

import { useEffect, useRef, useState } from 'react';
import type { Translations } from '@/types';
import { FooterLinks } from '@/components/home/FooterLinks';
import {
  ArrowIcon,
  CheckIcon,
  CopyIcon,
  ExternalIcon,
  MailIcon,
} from '@/components/home/HomePrimitives';
import { contactPrimaryLinkClassName } from '@/components/home/homeClassNames';
import { recordJourneyEvent } from '@/lib/journey-events';

export function ContactSection({ translations }: { translations: Translations }) {
  const { general, home, cta } = translations;
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'error'>('idle');
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    let success = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(cta.email);
        success = true;
      }
    } catch {
      success = false;
    }

    if (!success) {
      const textarea = document.createElement('textarea');
      textarea.value = cta.email;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        success = document.execCommand('copy');
      } catch {
        success = false;
      }
      document.body.removeChild(textarea);
    }

    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
    }

    if (success) {
      recordJourneyEvent('contact_click', 'copy-email');
      setCopyState('copied');
      timeoutRef.current = window.setTimeout(() => {
        setCopyState('idle');
        timeoutRef.current = null;
      }, 2600);
    } else {
      setCopyState('error');
      timeoutRef.current = window.setTimeout(() => {
        setCopyState('idle');
        timeoutRef.current = null;
      }, 4500);
    }
  };

  return (
    <section id="contact" data-section className="border-t border-border pb-16 pt-16">
      <div className="contact-letter relative grid gap-10 rounded-xl p-6 sm:p-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:p-14">
        <div className="flex flex-col justify-between gap-6">
          <h2 className="serif-display max-w-xl text-3xl leading-tight sm:text-4xl lg:text-5xl">
            {home.contactTitle}
          </h2>
          {cta.availabilityDetail && (
            <p className="mono-copy max-w-md border-t border-current/25 pt-4 text-xs leading-6 text-current/80">
              {cta.availabilityDetail}
            </p>
          )}
        </div>
        <div className="flex flex-col items-start gap-5 lg:border-l lg:border-current/25 lg:pl-12">
          <span
            className="letter-stamp flex h-12 w-12 items-center justify-center border border-dashed border-current/45"
            aria-hidden="true"
          >
            <MailIcon />
          </span>
          <p className="max-w-md text-base leading-7">{home.contactBody}</p>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${cta.email}`}
              className={contactPrimaryLinkClassName}
              onClick={() => recordJourneyEvent('contact_click', 'contact-section')}
            >
              {cta.buttonText}
              <ArrowIcon />
            </a>
            <button
              type="button"
              data-proof="copy-email"
              onClick={() => {
                void handleCopyEmail();
              }}
              className="inline-flex min-h-14 items-center justify-center gap-2.5 rounded border border-current/60 bg-transparent px-5 py-3.5 text-sm font-medium text-current transition hover:border-current hover:bg-current/10"
            >
              {copyState === 'copied' ? <CheckIcon /> : <CopyIcon />}
              <span>
                {copyState === 'copied'
                  ? (cta.copiedEmail ?? 'Email copied')
                  : (cta.copyEmail ?? 'Copy email')}
              </span>
            </button>
          </div>
          {copyState === 'error' && (
            <p className="text-xs font-medium text-current/90" role="status" aria-live="polite">
              {cta.copyError ?? 'Select the email below to copy'}
            </p>
          )}
          <span className="sr-only" role="status" aria-live="polite">
            {copyState === 'copied'
              ? (cta.copiedEmail ?? 'Email copied')
              : copyState === 'error'
                ? (cta.copyError ?? 'Select the email below to copy')
                : ''}
          </span>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-sm">
            <span className="mono-copy select-all break-all text-xs text-current/85">
              {cta.email}
            </span>
            <a
              href={general.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium underline decoration-current/45 hover:decoration-current"
              onClick={() => recordJourneyEvent('external_profile_click', 'linkedin-contact')}
            >
              <span>{general.buttons.linkedin}</span>
              <ExternalIcon />
            </a>
          </div>
        </div>
      </div>
      <footer className="mt-12 flex flex-wrap items-end justify-between gap-8">
        <a
          href="#top"
          className="footer-signature serif-display inline-flex items-center gap-3 text-xl"
          aria-label={`${general.name} — ${home.backToTop}`}
        >
          {general.name}
          <ArrowIcon className="h-4 w-4 -rotate-90 text-secondary-300" />
        </a>
        <FooterLinks translations={translations} />
      </footer>
    </section>
  );
}

'use client';

import Image from 'next/image';
import type { Translations } from '@/types';
import { ExternalIcon } from '@/components/home/HomePrimitives';

export function AtelierLibrary({ translations }: { translations: Translations }) {
  const { general, home, atelier, education, experiences, experienceSummary, skills } = translations;
  const primaryEducation = education[0];
  const operator = general.operatorSignal;
  const lanes = [
    ['Backend', skills.backend], ['Frontend', skills.frontend],
    ['Mobile', skills.mobile ?? []], [atelier.qualityLabel, skills.quality ?? []],
    ['DevOps', skills.devops], [atelier.agenticLabel, skills.agentic ?? []], ['Web3', skills.web3 ?? []],
  ] as const;

  return (
    <div className="atelier-library" data-proof="atelier-library">
      <header className="atelier-library-intro">
        <p>{atelier.libraryNote}</p>
        <h2>{atelier.libraryHeading}</h2>
      </header>
      <div className="atelier-book">
        <nav className="atelier-book-tabs" aria-label={atelier.libraryLabel}>
          <a href="#about">{general.sections.about}</a>
          <a href="#experience">{general.sections.experiences}</a>
          <a href="#stack">{home.nav.stack}</a>
        </nav>
        <section id="about" data-section className="atelier-book-spread atelier-profile" aria-labelledby="atelier-profile-title">
          <aside className="atelier-book-margin">
            <p className="atelier-book-caption">{atelier.profileNotebook}</p>
            <figure className="atelier-book-photo">
              <Image src="/images/profile-shoreline.jpg" alt={atelier.portraitAlt} width={520} height={620} sizes="(min-width: 800px) 260px, 60vw" />
              <figcaption>{atelier.portraitCaption}</figcaption>
            </figure>
            <p className="atelier-book-owner">{general.name}<br />{general.location} · {general.availability ?? 'Remote'}</p>
            <dl className="atelier-book-proof">
              {(general.proofPoints ?? []).map((point) => <div key={point.label}><dt>{point.label}</dt><dd>{point.value}</dd></div>)}
            </dl>
          </aside>
          <div className="atelier-book-writing">
            <h3 id="atelier-profile-title">{home.aboutHand}</h3>
            <p className="atelier-book-lead">{general.headline}</p>
            <p>{home.sub}</p>
            <p className="atelier-book-hand">{home.intro}</p>
            <div className="atelier-book-prose">{general.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
            {operator && <div className="atelier-book-method">
              <h4>{operator.title}</h4>
              <p>{operator.description}</p>
              <ol>{operator.steps.map((step) => <li key={step}>{step}</li>)}</ol>
            </div>}
          </div>
        </section>
        <section id="experience" data-section className="atelier-book-spread" aria-labelledby="atelier-career-title">
          <div className="atelier-book-margin">
            <p className="atelier-book-caption">{atelier.experienceNotebook}</p>
            <h3 id="atelier-career-title">{home.experienceHeading}</h3>
          </div>
          <div className="atelier-book-writing">
            {experiences.map((experience) => <details className="atelier-career-entry" key={`${experience.company}-${experience.startDate}`}>
              <summary>
                <span className="atelier-book-date">{experience.startDate} — {experience.endDate}</span>
                <span className="atelier-career-title">{experience.title}</span>
                <span className="atelier-book-company">{experience.company}</span>
              </summary>
              <div className="atelier-career-description">
                <p>{experience.description}</p>
                <ul className="atelier-book-terms">{experience.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
              </div>
            </details>)}
            {primaryEducation && <details id="education" className="atelier-career-entry atelier-book-education">
              <summary>
                <span className="atelier-book-date">{primaryEducation.startDate} — {primaryEducation.endDate}</span>
                <span className="atelier-career-title">{primaryEducation.degree} · {primaryEducation.subject}</span>
                <span className="atelier-book-company">{primaryEducation.university}</span>
              </summary>
              <div className="atelier-career-description">
                <p>{primaryEducation.description}</p>
                <a href={primaryEducation.href} target="_blank" rel="noopener noreferrer">{general.sections.education}<ExternalIcon /></a>
              </div>
            </details>}
          </div>
        </section>
        <section id="stack" data-section className="atelier-book-spread" aria-labelledby="atelier-tools-title">
          <div className="atelier-book-margin">
            <p className="atelier-book-caption">{atelier.stackNotebook}</p>
            <h3 id="atelier-tools-title">{experienceSummary.title}</h3>
            <ul className="atelier-book-summary">{experienceSummary.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
          </div>
          <div className="atelier-book-writing">
            <h4 className="atelier-book-caption">{general.sections.skills}</h4>
            <dl className="atelier-tools-inventory">{lanes.map(([label, terms]) => <div key={label}><dt>{label}</dt><dd>{terms.join(' · ')}</dd></div>)}</dl>
            <p className="atelier-book-hand">{home.stackNote}</p>
          </div>
        </section>
      </div>
    </div>
  );
}

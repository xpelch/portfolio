'use client';

import type { Translations } from '@/types';
import { ExternalIcon, SectionLabel } from '@/components/home/HomePrimitives';
import { timelineArticleClassName } from '@/components/home/homeClassNames';

export function ExperienceSection({ translations }: { translations: Translations }) {
  const { general, home, experiences } = translations;

  return (
    <section id="experience" data-section className="border-y border-border py-16">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="section-intro">
          <SectionLabel>{general.sections.experiences}</SectionLabel>
          <h2 className="serif-display mt-5 max-w-md text-3xl font-normal leading-snug text-on-surface sm:text-4xl">
            {home.experienceHeading}
          </h2>
        </div>
        <div className="experience-timeline">
          {experiences.map((experience) => {
            const hasExternalLink = experience.href.startsWith('https://');
            return (
              <article
                key={`${experience.company}-${experience.startDate}`}
                className={timelineArticleClassName}
              >
                <div className="timeline-date mono-copy text-xs leading-6 text-text-muted">
                  {experience.startDate}
                  <br />
                  {experience.endDate}
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-on-surface">
                    {experience.title}
                  </h3>
                  {hasExternalLink ? (
                    <a
                      href={experience.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1.5 text-secondary-300 transition hover:text-secondary-400"
                    >
                      <span>{experience.company}</span>
                      <ExternalIcon />
                    </a>
                  ) : (
                    <p className="mt-1 text-secondary-300">{experience.company}</p>
                  )}
                  {experience.workArrangement && (
                    <p className="mt-1 text-sm leading-6 text-text-muted">
                      {experience.workArrangement}
                    </p>
                  )}
                  <p className="mt-3 text-sm leading-6 text-text-secondary">
                    {experience.description}
                  </p>
                  {experience.highlights && experience.highlights.length > 0 && (
                    <ul className="mt-3.5 space-y-2 text-sm leading-6 text-on-background">
                      {experience.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="grid grid-cols-[0.85rem_1fr] gap-2.5"
                        >
                          <span
                            className="mt-2.5 h-px bg-secondary-300"
                            aria-hidden="true"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {experience.skills.slice(0, 6).map((skill) => (
                      <span
                        key={skill}
                        className="mono-copy rounded border border-border px-2 py-1 text-[0.68rem] text-text-secondary"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

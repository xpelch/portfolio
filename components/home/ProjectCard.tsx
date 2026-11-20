import { recordJourneyEvent } from '@/lib/journey-events';
import type { Project, Translations } from '@/types';
import { ExternalIcon } from './HomePrimitives';

export function ProjectCard({
  project,
  index,
  labels,
}: {
  project: Project;
  index: number;
  labels: Translations['home']['labels'];
}) {
  const isPrivate = project.href === '#';
  const cardClassName = `project-sheet project-sheet-${index} group grid overflow-hidden ${
    isPrivate ? 'cursor-default' : 'project-sheet-link'
  }`;

  const cardBody = (
    <>
      <div className="project-masthead flex flex-col gap-4 p-6 sm:p-7">
        <div className="space-y-2">
          <p className="mono-copy text-xs leading-5 text-secondary-300">
            {project.framework}
          </p>
          <h3 className="serif-display text-2xl font-normal leading-tight text-on-surface sm:text-3xl">
            {project.name}
          </h3>
        </div>
        <p className="text-sm leading-6 text-text-secondary">
          {project.description}
        </p>
        <div className="mt-auto flex flex-wrap gap-2 pt-2">
          {(project.stack?.slice(0, 4) ?? [project.framework]).map(
            (technology) => (
              <span
                key={technology}
                className="project-tag mono-copy rounded px-2 py-1 text-[0.7rem] text-text-secondary"
              >
                {technology}
              </span>
            ),
          )}
        </div>
        <span className="mono-copy text-xs text-text-muted">
          {project.stars}
        </span>
      </div>

      <div className="flex flex-col justify-between gap-6 p-6 sm:p-7">
        <div className="space-y-5">
          {project.metricValue && (
            <div className="rounded-lg border border-secondary-300/35 bg-surface-100/55 px-4 py-3.5">
              {project.metricLabel && (
                <p className="mono-copy text-[0.7rem] uppercase tracking-[0.12em] text-secondary-300">
                  {project.metricLabel}
                </p>
              )}
              <p className="mt-1 text-base font-medium leading-snug text-on-surface">
                {project.metricValue}
              </p>
            </div>
          )}

          <dl className="project-facts grid gap-x-8 gap-y-4 text-sm sm:grid-cols-2">
            {project.role && (
              <div data-proof="project-role">
                <dt className="mono-copy text-[0.7rem] tracking-[0.12em] text-text-muted">
                  {labels.role}
                </dt>
                <dd className="mt-1 text-on-background">{project.role}</dd>
              </div>
            )}
            {project.constraint && (
              <div data-proof="project-constraint">
                <dt className="mono-copy text-[0.7rem] tracking-[0.12em] text-text-muted">
                  {labels.constraint}
                </dt>
                <dd className="mt-1 text-text-secondary">
                  {project.constraint}
                </dd>
              </div>
            )}
          </dl>
        </div>

        <div className="project-action mt-auto flex min-h-12 items-center justify-between gap-3 border-t border-border pt-4 text-sm font-medium text-secondary-300">
          <span>{isPrivate ? labels.private : labels.open}</span>
          {!isPrivate && (
            <span
              className="project-arrow flex h-9 w-9 items-center justify-center rounded-full border border-border"
              aria-hidden="true"
            >
              <ExternalIcon />
            </span>
          )}
        </div>
      </div>
    </>
  );

  if (isPrivate) {
    return (
      <article
        className={cardClassName}
        aria-label={`${project.name}: ${project.description}`}
        data-proof="project-card"
        data-project-state="private"
      >
        {cardBody}
      </article>
    );
  }

  return (
    <a
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
      className={cardClassName}
      aria-label={`${project.name} — ${labels.open}`}
      data-proof="project-card"
      data-project-state="public"
      onClick={() => recordJourneyEvent('project_open', project.name)}
    >
      {cardBody}
    </a>
  );
}

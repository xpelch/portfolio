import { recordJourneyEvent } from '@/lib/journey-events';
import type { Project } from '@/types';
import { ExternalIcon } from './HomePrimitives';

type ProjectCardLabels = {
  role: string;
  constraint: string;
  outcome: string;
  proof: string;
  private: string;
  open: string;
};

export function ProjectCard({
  project,
  index,
  labels,
}: {
  project: Project;
  index: number;
  labels: ProjectCardLabels;
}) {
  const isPrivate = project.href === '#';
  const cardClassName = `project-sheet project-sheet-${index} group grid overflow-hidden ${
    isPrivate ? 'cursor-default' : 'project-sheet-link'
  }`;
  const cardBody = (
    <>
      <div className="project-masthead flex flex-col gap-5 p-6 sm:p-8">
        <h3 className="serif-display text-3xl font-normal leading-tight text-on-surface">{project.name}</h3>
        <p className="mono-copy text-xs leading-5 text-secondary-300">{project.framework}</p>
        <p className="text-sm leading-6 text-text-secondary">{project.description}</p>
        <div className="mt-auto flex flex-wrap gap-2 pt-2">
          {(project.stack?.slice(0, 4) ?? [project.framework]).map((technology) => (
            <span key={technology} className="project-tag mono-copy rounded px-2 py-1 text-[0.65rem] text-text-secondary">{technology}</span>
          ))}
        </div>
        <span className="text-xs text-text-secondary">{project.stars}</span>
      </div>
      <div className="flex flex-col gap-6 p-6 sm:p-8">
        <dl className="project-facts grid gap-x-8 gap-y-6 text-sm sm:grid-cols-2">
          {project.role && (
            <div data-proof="project-role">
              <dt className="mono-copy text-[0.68rem] tracking-[0.12em] text-text-muted">{labels.role}</dt>
              <dd className="mt-1 text-on-background">{project.role}</dd>
            </div>
          )}
          {project.constraint && (
            <div data-proof="project-constraint">
              <dt className="mono-copy text-[0.68rem] tracking-[0.12em] text-text-muted">{labels.constraint}</dt>
              <dd className="mt-1 text-text-secondary">{project.constraint}</dd>
            </div>
          )}
          {project.outcome && (
            <div>
              <dt className="mono-copy text-[0.68rem] tracking-[0.12em] text-text-muted">{labels.outcome}</dt>
              <dd className="mt-1 text-on-background">{project.outcome}</dd>
            </div>
          )}
          {project.proof && (
            <div>
              <dt className="mono-copy text-[0.68rem] tracking-[0.12em] text-text-muted">{labels.proof}</dt>
              <dd className="mt-1 text-text-secondary">{project.proof}</dd>
            </div>
          )}
        </dl>
        <div className="project-action mt-auto flex min-h-12 items-center justify-between gap-2 border-t border-border pt-4 text-sm font-medium text-secondary-300">
          <span>{project.href === '#' ? labels.private : labels.open}</span>
          {project.href !== '#' && <span className="project-arrow flex h-9 w-9 items-center justify-center rounded-full border border-border"><ExternalIcon /></span>}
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
      aria-label={`${project.name}: ${project.description}`}
      data-proof="project-card"
      data-project-state="public"
      onClick={() => recordJourneyEvent('project_open', project.name)}
    >
      {cardBody}
    </a>
  );
}

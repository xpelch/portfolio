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
  const cardClassName = `project-sheet project-sheet-${index} group flex flex-col overflow-hidden ${
    isPrivate ? 'cursor-default' : 'project-sheet-link'
  }`;
  const cardBody = (
    <>
      <div className="project-masthead border-b border-border p-6">
        <h3 className="text-2xl font-medium leading-tight text-on-surface">{project.name}</h3>
        <p className="mono-copy mt-4 text-xs leading-5 text-secondary-300">{project.framework}</p>
        <span className="mt-3 inline-block text-xs text-text-secondary">{project.stars}</span>
      </div>
      <div className="flex flex-1 flex-col gap-5 p-6">
        <p className="text-sm leading-6 text-text-secondary">{project.description}</p>
        <dl className="space-y-3 border-t border-border pt-4 text-sm">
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
        <div className="mt-auto flex flex-wrap gap-2">
          {(project.stack?.slice(0, 4) ?? [project.framework]).map((technology) => (
            <span key={technology} className="project-tag mono-copy rounded px-2 py-1 text-[0.65rem] text-text-secondary">{technology}</span>
          ))}
        </div>
        <div className="flex items-center justify-between gap-2 border-t border-border pt-4 text-sm font-medium text-secondary-300">
          <span>{project.href === '#' ? labels.private : labels.open}</span>
          {project.href !== '#' && <ExternalIcon />}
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

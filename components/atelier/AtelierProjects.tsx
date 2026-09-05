'use client';

import { useEffect, useRef } from 'react';
import { containDialogFocus } from '@/lib/dialog-focus';
import type { Translations } from '@/types';
import { ArrowIcon, ExternalIcon } from '@/components/home/HomePrimitives';
import { recordJourneyEvent } from '@/lib/journey-events';

type AtelierProjectsProps = {
  translations: Translations;
  activeProject: number | null;
  onOpenProject: (index: number, trigger: HTMLElement) => void;
  onCloseProject: () => void;
  onNavigate: (id: string) => void;
  onToggleLanguage: () => void;
};

export function AtelierProjects({ translations, activeProject, onOpenProject, onCloseProject, onNavigate, onToggleLanguage }: AtelierProjectsProps) {
  const { atelier, home, general, projects } = translations;
  const dialogRef = useRef<HTMLDialogElement>(null);
  const releaseDialogRef = useRef<(() => void) | null>(null);
  const selected = activeProject === null ? undefined : projects.slice(0, 3)[activeProject];
  const isOpen = selected !== undefined;

  useEffect(() => {
    if (!isOpen || !dialogRef.current) return;
    const dialog = dialogRef.current;
    const trigger = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const scrollX = window.scrollX;
    const scrollY = window.scrollY;
    const triggerBounds = trigger?.getBoundingClientRect();
    const body = document.body;
    const previous = { position: body.style.position, top: body.style.top, left: body.style.left, width: body.style.width, overflow: body.style.overflow };
    let released = false;

    // A fixed body preserves the exact reading position, including on mobile Safari.
    body.style.position = 'fixed';
    body.style.top = `-${scrollY}px`;
    body.style.left = `-${scrollX}px`;
    body.style.width = '100%';
    body.style.overflow = 'hidden';
    dialog.showModal();
    dialog.scrollTop = 0;
    if (triggerBounds) {
      const bounds = dialog.getBoundingClientRect();
      dialog.style.transformOrigin = `${triggerBounds.left + triggerBounds.width / 2 - bounds.left}px ${triggerBounds.top + triggerBounds.height / 2 - bounds.top}px`;
    }

    const release = () => {
      if (released) return;
      released = true;
      dialog.close();
      Object.assign(body.style, previous);
      window.scrollTo({ left: scrollX, top: scrollY, behavior: 'instant' });
      if (trigger?.isConnected) trigger.focus({ preventScroll: true });
      releaseDialogRef.current = null;
    };
    releaseDialogRef.current = release;
    return release;
  }, [isOpen]);

  const navigateFromDossier = (id: string) => {
    releaseDialogRef.current?.();
    onCloseProject();
    onNavigate(id);
  };

  return (
    <section id="projects" data-section className="atelier-projects" aria-labelledby="atelier-projects-title">
      <header className="atelier-desk-note">
        <h2 id="atelier-projects-title">{atelier.deskHeading}</h2>
        <p>{atelier.deskNote}</p>
      </header>
      <div className="atelier-folders">
        {projects.slice(0, 3).map((project, index) => (
          <article key={index} className={`atelier-folder atelier-folder-${index}`} data-proof="project-card" data-project-state={project.href === '#' ? 'private' : 'public'}>
            <button type="button" className="atelier-folder-cover" data-project-open={index} aria-haspopup="dialog" aria-label={`${atelier.openProject} — ${project.name}`} onClick={(event) => onOpenProject(index, event.currentTarget)}>
              <span className="atelier-folder-tab">{project.framework}</span>
              <span className="atelier-folder-sheet" aria-hidden="true" />
              <span className="atelier-folder-label">
                <span className="atelier-folder-title">{project.name}</span>
                <span className="atelier-folder-description">{project.description}</span>
                <span className="atelier-folder-action">{atelier.openProject}<ArrowIcon /></span>
              </span>
              <span className="atelier-folder-status">{project.stars}</span>
            </button>
          </article>
        ))}
      </div>
      <footer className="atelier-desk-footer">
        {projects[3] && <p>{home.projectsNote}</p>}
        <a href={general.socials.github} target="_blank" rel="noopener noreferrer" onClick={() => recordJourneyEvent('external_profile_click', 'github-projects')}>{home.allProjects}<ExternalIcon /></a>
      </footer>
      <dialog ref={dialogRef} className="atelier-dossier" data-proof="project-dossier" aria-labelledby="atelier-dossier-title" onKeyDown={containDialogFocus} onCancel={(event) => { event.preventDefault(); onCloseProject(); }}>
        {selected && <>
          <div className="atelier-dossier-toolbar">
            <button type="button" data-proof="project-dossier-close" onClick={onCloseProject} autoFocus>{atelier.closeDossier}<span aria-hidden="true">×</span></button>
            <button type="button" data-proof="project-dossier-language" onClick={onToggleLanguage}>{home.commandLanguageLabel}</button>
          </div>
          <article className="atelier-dossier-paper">
            <h2 id="atelier-dossier-title">{selected.name}</h2>
            <div className="atelier-dossier-meta"><span>{selected.framework}</span><span>{selected.stars}</span></div>
            <p className="atelier-dossier-description">{selected.description}</p>
            <dl className="atelier-dossier-evidence">
              {selected.role && <div data-proof="project-role"><dt>{home.labels.role}</dt><dd>{selected.role}</dd></div>}
              {selected.constraint && <div data-proof="project-constraint"><dt>{home.labels.constraint}</dt><dd>{selected.constraint}</dd></div>}
              {selected.outcome && <div><dt>{home.labels.outcome}</dt><dd>{selected.outcome}</dd></div>}
              {selected.proof && <div><dt>{home.labels.proof}</dt><dd>{selected.proof}</dd></div>}
            </dl>
            {selected.stack && <ul className="atelier-dossier-stack" aria-label={general.navigation.skills}>{selected.stack.map((technology) => <li key={technology}>{technology}</li>)}</ul>}
            {selected.href === '#' ? <p className="atelier-dossier-private">{home.labels.private}</p> : <a className="atelier-dossier-external" href={selected.href} target="_blank" rel="noopener noreferrer" onClick={() => recordJourneyEvent('project_open', selected.name)}>{home.labels.open}<ExternalIcon /></a>}
          </article>
          <nav className="atelier-dossier-navigation" aria-label={atelier.indexLabel}>
            <button type="button" onClick={() => navigateFromDossier('projects')}>{home.nav.projects}</button>
            <button type="button" onClick={() => navigateFromDossier('experience')}>{home.nav.experience}</button>
            <button type="button" onClick={() => navigateFromDossier('contact')}>{general.navigation.contact}<ArrowIcon /></button>
          </nav>
        </>}
      </dialog>
    </section>
  );
}

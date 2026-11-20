"use client";

import { useEffect, useRef } from "react";
import type { Project, Translations } from "@/types";
import { ExternalIcon } from "./HomePrimitives";
import { ProjectArchitectureDiagram } from "./ProjectArchitectureDiagram";
import { recordJourneyEvent } from "@/lib/journey-events";
import "@/app/project-reader.css";

export function ProjectReader({
  projects,
  selected,
  onSelect,
  onClose,
  labels,
  isFrench,
}: {
  projects: Project[];
  selected: number | null;
  onSelect: (index: number) => void;
  onClose: () => void;
  labels: Translations["home"]["labels"];
  isFrench: boolean;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const previousSelection = useRef<number | null>(null);
  const open = selected !== null;
  const project = selected === null ? null : projects[selected];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!open || !dialog) return;
    const trigger = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";

    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      if (trigger instanceof HTMLElement && trigger.isConnected) {
        trigger.focus({ preventScroll: true });
      }
    };
  }, [open]);

  useEffect(() => {
    if (
      selected !== null &&
      previousSelection.current !== null &&
      selected !== previousSelection.current
    ) {
      titleRef.current?.focus({ preventScroll: true });
      dialogRef.current?.scrollTo({ top: 0, behavior: "instant" });
    }
    previousSelection.current = selected;
  }, [selected]);

  const facts = project
    ? [
        [labels.role, project.role],
        [labels.constraint, project.constraint],
        [labels.outcome, project.outcome],
        [labels.proof, project.proof],
      ]
    : [];

  return (
    <dialog
      ref={dialogRef}
      className="project-reader"
      aria-labelledby="reader-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onKeyDown={(event) => event.stopPropagation()}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      {project && selected !== null && (
        <div className="reader-desk">
          <header className="reader-toolbar">
            <span className="mono-copy">
              {isFrench ? "Sur le bureau" : "On the desk"}{" "}
              <span aria-hidden="true">
                / {String(selected + 1).padStart(2, "0")}
              </span>
            </span>
            <button
              type="button"
              className="reader-close"
              onClick={onClose}
              autoFocus
              aria-label={isFrench ? "Fermer le dossier" : "Close project file"}
            >
              <span>{isFrench ? "Fermer" : "Close"}</span>
              <span aria-hidden="true">×</span>
            </button>
          </header>
          <div className="reader-paper" key={project.name}>
            <div className="reader-spine" aria-hidden="true" />
            <div className="reader-heading">
              <p className="mono-copy reader-framework">{project.framework}</p>
              <h2
                ref={titleRef}
                tabIndex={-1}
                id="reader-title"
                className="serif-display"
              >
                {project.name}
              </h2>
              <p className="reader-description">{project.description}</p>
              <div className="reader-tags">
                {(project.stack ?? [project.framework]).map((technology) => (
                  <span key={technology} className="mono-copy">
                    {technology}
                  </span>
                ))}
              </div>
            </div>

            {project.metricValue && (
              <div className="reader-metric">
                {project.metricLabel && (
                  <span className="mono-copy reader-metric-label">
                    {project.metricLabel}
                  </span>
                )}
                <p className="reader-metric-value">{project.metricValue}</p>
              </div>
            )}

            {project.diagramKey && (
              <section className="reader-section">
                <h3 className="mono-copy reader-section-title">
                  {labels.systemOverview ??
                    (isFrench ? "Vue d'ensemble du système" : "System overview")}
                </h3>
                <ProjectArchitectureDiagram
                  diagramKey={project.diagramKey}
                  isFrench={isFrench}
                />
              </section>
            )}

            {project.decisions && project.decisions.length > 0 && (
              <section className="reader-section">
                <h3 className="mono-copy reader-section-title">
                  {labels.engineeringDecisions ??
                    (isFrench
                      ? "Décisions d'ingénierie clés"
                      : "Key engineering decisions")}
                </h3>
                <ol className="reader-decisions">
                  {project.decisions.map((decision, idx) => (
                    <li key={decision.title}>
                      <span className="mono-copy reader-decision-index">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <p className="reader-decision-title">{decision.title}</p>
                        <p className="reader-decision-detail">
                          {decision.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            <dl className="reader-facts">
              {facts.map(
                ([label, value]) =>
                  value && (
                    <div key={label}>
                      <dt className="mono-copy">{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ),
              )}
            </dl>
            <footer className="reader-proof">
              <span className="mono-copy">{project.stars}</span>
              {project.href === "#" ? (
                <span className="mono-copy">{labels.private}</span>
              ) : (
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    recordJourneyEvent("project_open", project.name)
                  }
                >
                  {labels.viewRepo ?? labels.open}
                  <ExternalIcon />
                </a>
              )}
            </footer>
          </div>
          <nav
            className="reader-navigation"
            aria-label={isFrench ? "Dossiers des projets" : "Project files"}
          >
            <button
              type="button"
              disabled={selected === 0}
              onClick={() => onSelect(selected - 1)}
            >
              <span aria-hidden="true">←</span>{" "}
              {isFrench ? "Précédent" : "Previous"}
            </button>
            <span className="mono-copy" aria-live="polite">
              {selected + 1} / {projects.length}
            </span>
            <button
              type="button"
              disabled={selected === projects.length - 1}
              onClick={() => onSelect(selected + 1)}
            >
              {isFrench ? "Suivant" : "Next"} <span aria-hidden="true">→</span>
            </button>
          </nav>
        </div>
      )}
    </dialog>
  );
}

"use client";

import type { Translations } from "@/types";
import { ProjectCard } from "@/components/home/ProjectCard";
import { ArrowIcon, ExternalIcon } from "@/components/home/HomePrimitives";
import { sectionGithubLinkClassName } from "@/components/home/homeClassNames";
import { recordJourneyEvent } from "@/lib/journey-events";
import { usePaperArrival } from "@/hooks/usePaperArrival";
import "@/app/paper-motion.css";
import { useLanguage } from "@/contexts/LanguageContext";
import { ProjectReader } from "@/components/home/ProjectReader";

export function ProjectsSection({
  translations,
  selectedProject,
  onSelectProject,
}: {
  translations: Translations;
  selectedProject: number | null;
  onSelectProject: (index: number | null) => void;
}) {
  const { general, home, projects } = translations;
  const featuredProjects = projects.slice(0, 3);
  const remainingProject = projects[3];
  const collectionRef = usePaperArrival();
  const { language } = useLanguage();
  const isFrench = language === "fr";

  const openProjectDossier = (index: number) => {
    const targetProject = featuredProjects[index];
    if (targetProject) {
      recordJourneyEvent("project_open", targetProject.name);
    }
    onSelectProject(index);
  };

  return (
    <section id="projects" data-section className="py-14">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <h2 className="serif-display text-3xl leading-tight text-on-surface sm:text-4xl">
          {home.recent}
        </h2>
        <a
          href={general.socials.github}
          target="_blank"
          rel="noopener noreferrer"
          className={sectionGithubLinkClassName}
          onClick={() =>
            recordJourneyEvent("external_profile_click", "github-projects")
          }
        >
          <span>{home.allProjects}</span>
          <ExternalIcon />
        </a>
      </div>

      <div ref={collectionRef} className="project-collection grid gap-6">
        {featuredProjects.map((project, index) => (
          <div key={project.name} className="project-folio">
            <div className="folio-tabbar">
              <span className="folio-number mono-copy" aria-hidden="true">
                {String(index + 1).padStart(2, "0")} /{" "}
                {String(featuredProjects.length).padStart(2, "0")}
              </span>
              <button
                className="folio-read mono-copy inline-flex items-center gap-2"
                type="button"
                aria-haspopup="dialog"
                onClick={() => openProjectDossier(index)}
                aria-label={`${isFrench ? "Lire le dossier" : "Read project file"} — ${project.name}`}
              >
                <span>
                  {isFrench ? "Ouvrir le dossier" : "Open project file"}
                </span>
                <ArrowIcon className="h-3.5 w-3.5" />
              </button>
            </div>
            <ProjectCard project={project} index={index} labels={home.labels} />
          </div>
        ))}
      </div>
      {remainingProject && (
        <p className="handwritten ml-auto mt-6 max-w-xs rotate-[-2deg] text-xl text-text-secondary">
          {home.projectsNote}
        </p>
      )}
      <ProjectReader
        projects={featuredProjects}
        selected={selectedProject}
        onSelect={onSelectProject}
        onClose={() => onSelectProject(null)}
        labels={home.labels}
        isFrench={isFrench}
      />
    </section>
  );
}

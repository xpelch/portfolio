"use client";

import type { Translations } from "@/types";
import { ProjectCard } from "@/components/home/ProjectCard";
import { ArrowIcon } from "@/components/home/HomePrimitives";
import { sectionGithubLinkClassName } from "@/components/home/homeClassNames";
import { recordJourneyEvent } from "@/lib/journey-events";
import { usePaperArrival } from "@/hooks/usePaperArrival";
import "@/app/paper-motion.css";
import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { ProjectReader } from "@/components/home/ProjectReader";

export function ProjectsSection({
  translations,
}: {
  translations: Translations;
}) {
  const { general, home, projects } = translations;
  const featuredProjects = projects.slice(0, 3);
  const remainingProject = projects[3];
  const collectionRef = usePaperArrival();
  const [selected, setSelected] = useState<number | null>(null);
  const { language } = useLanguage();
  const isFrench = language === "fr";

  return (
    <section id="projects" data-section className="py-14">
      <div className="mb-8 flex items-end justify-between gap-5">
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
          {home.allProjects}
          <ArrowIcon />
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
                className="folio-read mono-copy"
                type="button"
                aria-haspopup="dialog"
                onClick={() => setSelected(index)}
                aria-label={`${isFrench ? "Lire le dossier" : "Read project file"} — ${project.name}`}
              >
                {isFrench ? "Ouvrir le dossier" : "Open project file"}{" "}
                <span aria-hidden="true">↗</span>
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
        selected={selected}
        onSelect={setSelected}
        onClose={() => setSelected(null)}
        labels={home.labels}
        isFrench={isFrench}
      />
    </section>
  );
}

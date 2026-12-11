"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  CommandDeck,
  type CommandDeckItem,
} from "@/components/home/CommandDeck";
import {
  languageRecoveryButtonClassName,
  languageRecoveryNoticeClassName,
} from "@/components/home/homeClassNames";
import { CloseIcon, MailIcon, MenuIcon } from "@/components/home/HomePrimitives";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import { useTypingLoop } from "@/hooks/useTypingLoop";
import { useVisitCounter } from "@/hooks/useVisitCounter";
import { recordJourneyEvent } from "@/lib/journey-events";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { StackSection } from "@/components/sections/StackSection";
import { ContactSection } from "@/components/sections/ContactSection";

const SECTION_IDS = ["projects", "experience", "about", "stack", "contact"] as const;

export default function Home() {
  const { translations, loading, language, setLanguage, languageNotice } =
    useLanguage();
  const [commandOpen, setCommandOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<number | null>(null);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const commandTriggerRef = useRef<HTMLButtonElement | null>(null);
  const mobileMenuButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastFocusedElementRef = useRef<HTMLElement | null>(null);
  const visitCount = useVisitCounter();

  const terminalText = useTypingLoop(
    translations?.home.terminalMessages ?? [],
    commandTriggerRef,
  );

  const openCommandDeck = useCallback(() => {
    lastFocusedElementRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : commandTriggerRef.current;
    setMobileMenuOpen(false);
    setCommandOpen(true);
  }, []);

  const closeCommandDeck = useCallback(() => {
    setCommandOpen(false);
    window.setTimeout(() => {
      (lastFocusedElementRef.current ?? commandTriggerRef.current)?.focus({
        preventScroll: true,
      });
    }, 0);
  }, []);

  const closeMobileMenu = useCallback((restoreFocus = false) => {
    setMobileMenuOpen(false);
    if (restoreFocus) {
      window.setTimeout(() => {
        mobileMenuButtonRef.current?.focus({ preventScroll: true });
      }, 0);
    }
  }, []);

  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (element): element is HTMLElement => Boolean(element),
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [loading]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isTextEntry =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.tagName === "SELECT" ||
        target?.isContentEditable;

      if (event.key === "Escape") {
        if (commandOpen) {
          closeCommandDeck();
          return;
        }
        if (mobileMenuOpen) {
          closeMobileMenu(true);
          return;
        }
      }

      const isSlashTrigger =
        event.key === "/" && !event.altKey && !event.ctrlKey && !event.metaKey;
      const isPaletteTrigger =
        event.key.toLowerCase() === "k" &&
        (event.metaKey || event.ctrlKey) &&
        !event.altKey;

      if (
        (isSlashTrigger || isPaletteTrigger) &&
        !isTextEntry &&
        !target?.closest("dialog")
      ) {
        event.preventDefault();
        if (commandOpen) {
          closeCommandDeck();
        } else {
          openCommandDeck();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    closeCommandDeck,
    closeMobileMenu,
    openCommandDeck,
    commandOpen,
    mobileMenuOpen,
  ]);

  if (loading || !translations) {
    return <LoadingSpinner />;
  }

  const { general, home, projects, cta } = translations;
  const isFrench = language === "fr";
  const featuredProjects = projects.slice(0, 3);
  const navLinks = [
    { id: "projects", href: "#projects", label: home.nav.projects },
    { id: "experience", href: "#experience", label: home.nav.experience },
    { id: "about", href: "#about", label: home.nav.about },
    { id: "stack", href: "#stack", label: home.nav.stack },
  ];

  const scrollToSection = (id: string) => {
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)")
      .matches
      ? "instant"
      : "smooth";
    document.getElementById(id)?.scrollIntoView({ behavior, block: "start" });
  };

  const projectsGroup = isFrench ? "Dossiers projets" : "Project dossiers";
  const navigateGroup = isFrench ? "Navigation" : "Navigate";
  const actionsGroup = isFrench ? "Actions" : "Actions";

  const commandItems: CommandDeckItem[] = [
    ...featuredProjects.map((project, index) => ({
      key: `dossier-${index}`,
      group: projectsGroup,
      label: project.name,
      meta: isFrench ? "dossier" : "dossier",
      action: () => {
        recordJourneyEvent("project_open", project.name);
        scrollToSection("projects");
        window.setTimeout(() => setSelectedProject(index), 80);
      },
    })),
    {
      key: "work",
      group: navigateGroup,
      label: home.commandWorkLabel,
      meta: "#projects",
      action: () => scrollToSection("projects"),
    },
    {
      key: "experience",
      group: navigateGroup,
      label: home.nav.experience,
      meta: "#experience",
      action: () => scrollToSection("experience"),
    },
    {
      key: "operator",
      group: navigateGroup,
      label: home.commandOperatorLabel,
      meta: "#about",
      action: () => scrollToSection("about"),
    },
    {
      key: "contact",
      group: navigateGroup,
      label: home.commandContactLabel,
      meta: "#contact",
      action: () => {
        recordJourneyEvent("contact_click", "command-deck");
        scrollToSection("contact");
      },
    },
    {
      key: "copy-email",
      group: actionsGroup,
      label: cta.copyEmail ?? (isFrench ? "Copier le courriel" : "Copy email"),
      meta: general.socials.email,
      action: () => {
        recordJourneyEvent("contact_click", "command-deck-copy");
        void navigator.clipboard?.writeText?.(general.socials.email);
      },
    },
    {
      key: "github",
      group: actionsGroup,
      label: "GitHub",
      meta: "external",
      action: () => {
        recordJourneyEvent("external_profile_click", "github");
        window.open(general.socials.github, "_blank", "noopener,noreferrer");
      },
    },
    {
      key: "linkedin",
      group: actionsGroup,
      label: "LinkedIn",
      meta: "external",
      action: () => {
        recordJourneyEvent("external_profile_click", "linkedin");
        window.open(general.socials.linkedin, "_blank", "noopener,noreferrer");
      },
    },
    {
      key: "language",
      group: actionsGroup,
      label: home.commandLanguageLabel,
      meta: isFrench ? "EN" : "FR",
      action: () => {
        const nextLanguage = isFrench ? "en" : "fr";
        recordJourneyEvent("language_switch", nextLanguage);
        setLanguage(nextLanguage);
      },
    },
  ];

  return (
    <div className="atelier-page min-h-screen text-on-background">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-secondary-300 focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-surface-100"
      >
        {home.labels.skipToContent ??
          (isFrench ? "Aller au contenu principal" : "Skip to main content")}
      </a>

      <header
        className="atelier-header sticky top-0 z-30 border-b border-border/40 bg-surface-100/95 backdrop-blur-md"
        onKeyDown={(event) => {
          if (event.key === "Escape" && mobileMenuOpen) {
            event.preventDefault();
            closeMobileMenu(true);
          }
        }}
      >
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-5 py-3 sm:px-8 lg:px-10">
          <a
            href="#top"
            className="group mono-copy inline-flex min-h-11 items-center text-sm font-semibold tracking-[0.06em]"
            aria-label={home.backToTop}
            onClick={() => closeMobileMenu(false)}
          >
            <span aria-hidden="true">
              <span className="text-secondary-300 transition group-hover:text-secondary-400">
                $
              </span>
              <span className="ml-2 text-on-surface transition group-hover:text-secondary-300">
                cd ~/
              </span>
            </span>
          </a>

          <nav
            className="hidden items-center gap-7 text-sm text-text-secondary md:flex"
            aria-label={
              isFrench ? "Navigation principale" : "Primary navigation"
            }
          >
            {navLinks.map((link) => {
              const isCurrent = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  className={`inline-flex min-h-6 items-center hover:text-on-surface ${
                    isCurrent ? "text-secondary-300" : ""
                  }`}
                  href={link.href}
                  aria-current={isCurrent ? "location" : undefined}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <LanguageSwitcher />
            <a
              href="#contact"
              className="hidden min-h-11 items-center justify-center gap-2 rounded-md border border-secondary-300/55 px-4 py-2 text-sm text-on-background transition hover:border-secondary-300 hover:text-secondary-300 sm:inline-flex md:min-h-9"
              onClick={() => recordJourneyEvent("contact_click", "header")}
            >
              <MailIcon />
              {general.buttons.getInTouch}
            </a>
            <button
              ref={mobileMenuButtonRef}
              type="button"
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded border border-border text-on-surface transition hover:border-secondary-300 hover:text-secondary-300 md:hidden"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav"
              aria-label={
                mobileMenuOpen
                  ? (home.labels.closeMenu ??
                    (isFrench ? "Fermer le menu" : "Close menu"))
                  : (home.labels.openMenu ??
                    (isFrench ? "Ouvrir le menu" : "Open menu"))
              }
              onClick={() => setMobileMenuOpen((open) => !open)}
            >
              {mobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            id="mobile-nav"
            aria-label={isFrench ? "Navigation mobile" : "Mobile navigation"}
            className="absolute inset-x-0 top-full z-30 border-b border-border bg-surface-100 px-5 py-3 shadow-2xl md:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="flex min-h-11 items-center justify-between rounded px-3 text-base text-on-surface transition hover:bg-surface-200 hover:text-secondary-300"
                  onClick={() => closeMobileMenu(false)}
                >
                  <span>{link.label}</span>
                  <span
                    className="mono-copy text-xs text-text-muted"
                    aria-hidden="true"
                  >
                    {link.href}
                  </span>
                </a>
              ))}
              <a
                href="#contact"
                className="mt-1 flex min-h-11 items-center justify-between rounded border border-secondary-300/45 bg-surface-200 px-3 text-base font-medium text-secondary-300 transition hover:bg-secondary-300 hover:text-surface-100"
                onClick={() => {
                  recordJourneyEvent("contact_click", "mobile-nav");
                  closeMobileMenu(false);
                }}
              >
                <span>{general.buttons.getInTouch}</span>
                <span className="mono-copy text-xs" aria-hidden="true">
                  #contact
                </span>
              </a>
            </div>
          </nav>
        )}
      </header>

      {mobileMenuOpen && (
        <div
          data-proof="mobile-nav-backdrop"
          className="fixed inset-0 z-20 bg-surface-100/72 backdrop-blur-[2px] md:hidden"
          aria-hidden="true"
          onClick={() => closeMobileMenu(false)}
        />
      )}

      <main
        id="main-content"
        className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-8 sm:px-8 lg:px-10"
      >
        {languageNotice === "recovered" && (
          <div
            role="status"
            data-proof="language-recovery"
            className={languageRecoveryNoticeClassName}
          >
            <div>
              <p className="mono-copy text-xs tracking-[0.14em] text-secondary-300">
                {home.languageRecoveryTitle}
              </p>
              <p className="mt-2 max-w-2xl leading-6">
                {home.languageRecoveryBody}
              </p>
            </div>
            <button
              type="button"
              data-proof="language-recovery-action"
              className={languageRecoveryButtonClassName}
              onClick={() => {
                void setLanguage(isFrench ? "en" : "fr");
              }}
            >
              {home.languageRecoveryAction}
            </button>
          </div>
        )}

        <HeroSection
          translations={translations}
          visitCount={visitCount}
          terminalText={terminalText}
          commandTriggerRef={commandTriggerRef}
          onOpenCommandDeck={openCommandDeck}
        />

        <ProjectsSection
          translations={translations}
          selectedProject={selectedProject}
          onSelectProject={setSelectedProject}
        />
        <ExperienceSection translations={translations} />
        <AboutSection translations={translations} />
        <StackSection translations={translations} />
        <ContactSection translations={translations} />
      </main>

      <CommandDeck
        open={commandOpen}
        onClose={closeCommandDeck}
        title={home.commandTitle}
        status={home.commandStatus}
        closeLabel={home.commandCloseLabel}
        searchPlaceholder={
          isFrench
            ? "Filtrer projets, sections ou actions..."
            : "Filter projects, sections, or actions..."
        }
        emptyLabel={
          isFrench ? "Aucune action correspondante." : "No matching actions."
        }
        commands={commandItems}
      />
    </div>
  );
}

"use client";

import Image from "next/image";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent,
  type RefObject,
} from "react";
import type { Translations } from "@/types";
import {
  ArrowIcon,
  GitHubIcon,
  MailIcon,
  LocationIcon,
} from "@/components/home/HomePrimitives";
import {
  commandTriggerClassName,
  heroPrimaryLinkClassName,
  heroProfileLinkClassName,
  heroSecondaryLinkClassName,
  heroTitleClassName,
} from "@/components/home/homeClassNames";
import { recordJourneyEvent } from "@/lib/journey-events";
import "@/app/workspace-motion.css";

const proofIcons = [
  "M3 10 16 3l13 7-13 7L3 10Zm0 6 13 7 13-7M3 22l13 7 13-7",
  "M4 26a14 14 0 1 1 24 0M16 19l8-9M6 19h2m1-8 1.5 1.5M16 7v2m8 10h2M18 21a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z",
  "M10 2h12a3 3 0 0 1 3 3v22a3 3 0 0 1-3 3H10a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3Zm3 4h6m-4 20h2",
];

type HeroSectionProps = {
  translations: Translations;
  visitCount: number | null;
  terminalText: string;
  commandTriggerRef: RefObject<HTMLButtonElement | null>;
  onOpenCommandDeck: () => void;
};

export function HeroSection({
  translations,
  visitCount,
  terminalText,
  commandTriggerRef,
  onOpenCommandDeck,
}: HeroSectionProps) {
  const { general, home } = translations;
  const { language } = useLanguage();
  const isFrench = language === "fr";
  const proofPoints = general.proofPoints ?? [];
  const sceneRef = useRef<HTMLDivElement>(null);
  const modelRef = useRef<HTMLDivElement>(null);
  const lightRef = useRef<HTMLSpanElement>(null);
  const pointerFrameRef = useRef<number | null>(null);
  const steamFrameRef = useRef<number | null>(null);
  const pointerTargetRef = useRef({ x: 0, y: 0, active: false });
  const lastSteamPulseRef = useRef(Number.NEGATIVE_INFINITY);
  const motionEnabledRef = useRef(false);
  const sceneVisibleRef = useRef(false);
  const mountedRef = useRef(true);
  const [sceneVisible, setSceneVisible] = useState(false);
  const [sceneEntered, setSceneEntered] = useState(false);
  const [motionEnabled, setMotionEnabled] = useState(false);
  const [steamPulsing, setSteamPulsing] = useState(false);
  const [lampOn, setLampOn] = useState(true);
  const [coffeeBurst, setCoffeeBurst] = useState(0);

  useEffect(() => {
    if (!coffeeBurst) return;
    const timeout = window.setTimeout(() => setCoffeeBurst(0), 1800);
    return () => window.clearTimeout(timeout);
  }, [coffeeBurst]);

  const lampLabel = isFrench
    ? "Allumer ou éteindre la lampe"
    : "Toggle desk lamp";
  const monitorLabel = isFrench
    ? "Ouvrir les actions rapides depuis l'écran"
    : "Open quick actions from monitor";
  const monitorTooltip = isFrench
    ? "Ouvrir les actions rapides"
    : home.commandTriggerLabel;

  const pulseSteam = useCallback(() => {
    if (!motionEnabledRef.current || !sceneVisibleRef.current) return;
    const now = performance.now();
    if (now - lastSteamPulseRef.current < 1800) return;
    lastSteamPulseRef.current = now;
    setSteamPulsing(false);
    steamFrameRef.current = window.requestAnimationFrame(() => {
      steamFrameRef.current = null;
      if (
        mountedRef.current &&
        motionEnabledRef.current &&
        sceneVisibleRef.current
      )
        setSteamPulsing(true);
    });
  }, []);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      if (steamFrameRef.current !== null)
        window.cancelAnimationFrame(steamFrameRef.current);
    };
  }, []);

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible = Boolean(entry?.isIntersecting);
        sceneVisibleRef.current = visible;
        setSceneVisible(visible);
        if (visible) {
          setSceneEntered(true);
          pulseSteam();
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(scene);
    return () => observer.disconnect();
  }, [pulseSteam]);

  useEffect(() => {
    const media = window.matchMedia(
      "(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)",
    );
    const syncMotionPreference = () => {
      const enabled = media.matches && !document.hidden;
      motionEnabledRef.current = enabled;
      setMotionEnabled(enabled);
      if (enabled && sceneVisibleRef.current) pulseSteam();
    };

    syncMotionPreference();
    media.addEventListener("change", syncMotionPreference);
    document.addEventListener("visibilitychange", syncMotionPreference);
    return () => {
      media.removeEventListener("change", syncMotionPreference);
      document.removeEventListener("visibilitychange", syncMotionPreference);
    };
  }, [pulseSteam]);

  useEffect(() => {
    const model = modelRef.current;
    const light = lightRef.current;
    if (!model || !light) return;

    const resetGeometry = () => {
      if (pointerFrameRef.current !== null) {
        window.cancelAnimationFrame(pointerFrameRef.current);
        pointerFrameRef.current = null;
      }
      pointerTargetRef.current = { x: 0, y: 0, active: false };
      model.style.transform = "";
      light.style.setProperty("--light-x", "50%");
      light.style.setProperty("--light-y", "35%");
    };

    if (!motionEnabled || !sceneVisible) resetGeometry();
    return resetGeometry;
  }, [motionEnabled, sceneVisible]);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!motionEnabledRef.current || !sceneRef.current) return;
    const bounds = sceneRef.current.getBoundingClientRect();
    pointerTargetRef.current = {
      x: ((event.clientX - bounds.left) / bounds.width) * 2 - 1,
      y: ((event.clientY - bounds.top) / bounds.height) * 2 - 1,
      active: true,
    };
    if (pointerFrameRef.current !== null) return;

    pointerFrameRef.current = window.requestAnimationFrame(() => {
      pointerFrameRef.current = null;
      if (!motionEnabledRef.current || !modelRef.current || !lightRef.current)
        return;
      const { x, y, active } = pointerTargetRef.current;
      const horizontal = Math.max(-1, Math.min(1, x));
      const vertical = Math.max(-1, Math.min(1, y));
      const rotateX = active ? vertical * -2 : 0;
      const rotateY = active ? horizontal * 2 : 0;
      modelRef.current.style.transform = `translateY(${active ? -3 : 0}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
      lightRef.current.style.setProperty(
        "--light-x",
        `${50 + horizontal * 22}%`,
      );
      lightRef.current.style.setProperty("--light-y", `${35 + vertical * 18}%`);
    });
  };

  const handlePointerLeave = () => {
    pointerTargetRef.current = { x: 0, y: 0, active: false };
    if (pointerFrameRef.current !== null) {
      window.cancelAnimationFrame(pointerFrameRef.current);
      pointerFrameRef.current = null;
    }
    if (modelRef.current) modelRef.current.style.transform = "";
    if (lightRef.current) {
      lightRef.current.style.setProperty("--light-x", "50%");
      lightRef.current.style.setProperty("--light-y", "35%");
    }
  };

  return (
    <section id="top" className="atelier-hero" data-lamp-on={lampOn}>
      <div className="atelier-clearing relative grid items-center lg:grid-cols-[1.06fr_1fr]">
        <div className="hero-copy relative min-w-0">
          <div className="mono-copy flex flex-wrap items-center gap-3 text-xs text-on-background [&_svg]:text-secondary-300">
            <span className="inline-flex items-center gap-2">
              <LocationIcon /> {general.location}
            </span>
            <span className="h-px w-6 bg-border" />
            <span className="availability inline-flex items-center gap-2.5">
              {isFrench ? "À distance" : (general.availability ?? "Remote")}
            </span>
          </div>
          <h1 className={heroTitleClassName}>
            {general.name}
            <span className="text-secondary-300" aria-hidden="true">
              .
            </span>
          </h1>
          <p className="hero-role serif-display text-xl text-secondary-300 sm:text-2xl">
            {general.role}
          </p>
          <p className="hero-headline max-w-lg text-lg leading-snug text-on-surface sm:text-2xl">
            {general.headline}
          </p>
          <p className="mt-3 max-w-lg text-base leading-relaxed text-text-secondary">
            {home.sub}
          </p>
          <div className="hero-actions mt-5 flex flex-wrap items-center gap-1 min-[370px]:gap-2 sm:mt-7 sm:gap-3">
            <a href="#projects" className={heroPrimaryLinkClassName}>
              {general.buttons.viewProjects}
              <ArrowIcon className="h-4 w-4 rotate-90" />
            </a>
            <a
              href={`mailto:${general.socials.email}`}
              className={heroSecondaryLinkClassName}
              onClick={() => recordJourneyEvent("contact_click", "hero")}
            >
              <span className="hidden min-[358px]:inline">
                <MailIcon />
              </span>
              {general.buttons.emailMe}
            </a>
            <a
              href={general.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className={heroProfileLinkClassName}
              onClick={() =>
                recordJourneyEvent("external_profile_click", "github")
              }
            >
              <GitHubIcon />{" "}
              <span className="sr-only sm:not-sr-only">GitHub</span>
            </a>
          </div>
          <p className="handwritten mt-7 hidden -rotate-2 text-2xl text-secondary-400 lg:block">
            {home.intro}
          </p>
        </div>

        <div className="workspace-composition relative mx-auto w-full">
          <div className="relative">
            <svg
              className="workspace-sky"
              aria-hidden="true"
              viewBox="0 0 500 500"
              fill="currentColor"
            >
              <path d="M432 34a16 16 0 1 0 18 22 17 17 0 0 1-18-22Z" />
              <path d="m455 25 1.3 6.7L462 33l-5.7 1.3L455 41l-1.3-6.7L448 33l5.7-1.3ZM84 89q0 9 7 10-7 1-7 10-1-9-8-10 7-1 8-10M48 154l1.5 5L54 160l-4.5 1.5-1.5 5-1.5-5L42 160l4.5-1ZM159 28q0 8 6 9-6 1-6 9-1-8-7-9 6-1 7-9M487 194q0 8 6 9-6 1-6 9-1-8-7-9 6-1 7-9" />
              <g className="workspace-constellation">
                <path
                  d="m21 103 30-48 26 8 39-28 17 12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth=".65"
                />
                <circle cx="21" cy="103" r="2" />
                <circle cx="51" cy="55" r="2" />
                <circle cx="77" cy="63" r="2" />
                <circle cx="116" cy="35" r="2" />
                <circle cx="133" cy="47" r="2" />
              </g>
            </svg>
            <div
              ref={sceneRef}
              className="workspace-scene"
              data-visible={sceneEntered}
              data-motion-active={motionEnabled && sceneVisible}
              onPointerMove={handlePointerMove}
              onPointerEnter={pulseSteam}
              onPointerLeave={handlePointerLeave}
            >
              <div ref={modelRef} className="workspace-model">
                <Image
                  src="/images/developer-atelier.png"
                  alt=""
                  width={1254}
                  height={1254}
                  priority
                  sizes="(min-width: 1024px) 560px, (min-width: 640px) 440px, 88vw"
                  className="aspect-square w-full object-contain"
                />
                <span
                  ref={lightRef}
                  className="workspace-light"
                  aria-hidden="true"
                />
                <span
                  className={`workspace-steam${steamPulsing ? " is-pulsing" : ""}`}
                  aria-hidden="true"
                >
                  <i />
                  <i />
                  <i />
                </span>
                <span
                  className="workspace-lamp-glow"
                  data-lamp-on={lampOn}
                  aria-hidden="true"
                />
                <button
                  type="button"
                  className="workspace-object-control workspace-lamp-control"
                  data-tooltip={lampLabel}
                  aria-label={lampLabel}
                  aria-pressed={lampOn}
                  onClick={() => setLampOn((current) => !current)}
                >
                  <span aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="workspace-object-control workspace-monitor-control"
                  data-tooltip={monitorTooltip}
                  aria-label={monitorLabel}
                  onClick={onOpenCommandDeck}
                >
                  <span aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="workspace-object-control workspace-cup-control"
                  aria-label={
                    isFrench
                      ? "Prendre une petite pause café"
                      : "Take a little coffee break"
                  }
                  data-tooltip={
                    isFrench ? "Une petite recharge ?" : "A little recharge?"
                  }
                  onClick={() => setCoffeeBurst((burst) => burst + 1)}
                >
                  <span aria-hidden="true" />
                </button>
                {coffeeBurst > 0 && (
                  <span
                    key={coffeeBurst}
                    className="workspace-coffee-burst"
                    aria-hidden="true"
                  >
                    {[0, 1, 2, 3].map((spark) => (
                      <svg
                        key={spark}
                        className="coffee-heal"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M9 3Q9 2 10 2h4q1 0 1 1v6h6q1 0 1 1v4q0 1-1 1h-6v6q0 1-1 1h-4q-1 0-1-1v-6H3q-1 0-1-1v-4q0-1 1-1h6Z" />
                        <path
                          d="M10 4h3M4 10h4"
                          fill="none"
                          stroke="#fff5d5"
                          strokeWidth="1.3"
                          strokeLinecap="round"
                          opacity=".65"
                        />
                      </svg>
                    ))}
                  </span>
                )}
                <span className="sr-only" role="status">
                  {coffeeBurst > 0
                    ? isFrench
                      ? "Petite pause, énergie retrouvée."
                      : "A little break. Energy restored."
                    : ""}
                </span>
              </div>
            </div>
            <div
              className="workspace-stamp absolute bottom-[10%] -rotate-12 text-center"
              aria-label={`${home.visitTitle}: ${visitCount ?? 1}`}
              data-proof="visit-counter"
              title={home.visitTitle}
            >
              <span className="mono-copy block text-[0.55rem] uppercase tracking-[0.12em] text-secondary-400">
                {home.visitLabel}
              </span>
              <span className="serif-display block text-xl leading-none text-secondary-300">
                {String(visitCount ?? 1).padStart(2, "0")}
              </span>
            </div>
          </div>

          <button
            ref={commandTriggerRef}
            type="button"
            onClick={onOpenCommandDeck}
            className={commandTriggerClassName}
            aria-label={home.commandTriggerLabel}
            data-proof="command-deck-trigger"
          >
            <span
              className="min-w-0 flex-1 overflow-hidden whitespace-nowrap"
              aria-hidden="true"
            >
              {terminalText}
            </span>
            <kbd
              className="flex h-6 w-6 shrink-0 items-center justify-center rounded border border-border text-text-muted"
              aria-hidden="true"
            >
              /
            </kbd>
          </button>
        </div>
      </div>
      <div className="hero-proof grid md:grid-cols-3">
        {proofPoints.map((point, index) => (
          <div key={point.label} className="flex items-center gap-4">
            <svg
              viewBox="0 0 32 32"
              aria-hidden="true"
              className="size-7 shrink-0 text-secondary-300 sm:size-8"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            >
              <path d={proofIcons[index]} />
            </svg>
            <div>
              <p className="mono-copy text-[0.68rem] uppercase tracking-[0.12em] text-secondary-300">
                {point.label}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-on-background sm:text-base">
                {point.value}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

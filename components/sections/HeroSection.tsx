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
  ExternalIcon,
  LocationIcon,
} from "@/components/home/HomePrimitives";
import {
  commandTriggerClassName,
  heroPrimaryLinkClassName,
  heroProfileLinkClassName,
  heroSecondaryLinkClassName,
  heroSectionClassName,
  heroTitleClassName,
} from "@/components/home/homeClassNames";
import { recordJourneyEvent } from "@/lib/journey-events";
import "@/app/workspace-motion.css";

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
    <section id="top" className={heroSectionClassName}>
      <div className="min-w-0 space-y-6 sm:space-y-7">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-secondary-300">
          <div className="flex items-center gap-2">
            <LocationIcon />
            <span className="mono-copy text-xs text-text-secondary">
              {general.location}
            </span>
          </div>
          <span className="hidden h-px w-8 bg-border sm:block" />
          <span className="mono-copy text-xs text-text-secondary">
            {isFrench ? "À distance" : (general.availability ?? "Remote")}
          </span>
        </div>
        <div className="space-y-5 sm:space-y-7">
          <h1 className={heroTitleClassName}>{general.name}</h1>
          <div className="space-y-4 sm:space-y-5">
            <p className="text-lg font-medium leading-tight text-secondary-300 sm:text-xl">
              {general.role}
            </p>
            <p className="max-w-xl text-xl leading-snug text-on-surface sm:text-2xl">
              {general.headline}
            </p>
            <p className="max-w-xl text-base leading-7 text-text-secondary">
              {home.sub}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a href="#projects" className={heroPrimaryLinkClassName}>
            {general.buttons.viewProjects}
            <ArrowIcon />
          </a>
          <a
            href={`mailto:${general.socials.email}`}
            className={heroSecondaryLinkClassName}
            onClick={() => recordJourneyEvent("contact_click", "hero")}
          >
            {general.buttons.emailMe}
            <ArrowIcon />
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
            GitHub
            <ExternalIcon />
          </a>
        </div>

        <div className="hero-proof grid max-w-2xl gap-4 border-t border-border pt-5 sm:grid-cols-3">
          {proofPoints.map((point) => (
            <div key={point.label}>
              <p className="mono-copy text-[0.68rem] tracking-[0.12em] text-text-muted">
                {point.label}
              </p>
              <p className="mt-2 text-sm text-on-background">{point.value}</p>
            </div>
          ))}
        </div>

        <p className="handwritten max-w-sm rotate-[-2deg] text-xl leading-7 text-secondary-300">
          {home.intro}
        </p>
      </div>

      <div className="workspace-composition relative mx-auto w-full max-w-xl px-3 pb-3 sm:px-5 lg:mr-0">
        <div className="relative overflow-visible">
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
                sizes="(min-width: 1024px) 480px, (min-width: 640px) 540px, 90vw"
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
            className="workspace-stamp absolute -left-1 bottom-14 z-20 min-h-14 min-w-14 rotate-[-6deg] border border-secondary-300/55 bg-surface-100 px-3 py-2 sm:-left-3"
            aria-label={`${home.visitTitle}: ${visitCount ?? 1}`}
            data-proof="visit-counter"
            title={home.visitTitle}
          >
            <span className="mono-copy block text-[0.65rem] uppercase tracking-[0.14em] text-text-muted">
              {home.visitLabel}
            </span>
            <span className="serif-display block text-2xl leading-none text-secondary-300">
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
    </section>
  );
}

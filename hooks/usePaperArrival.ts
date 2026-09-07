"use client";

import { useEffect, useRef } from "react";

/** Settle each folio once, without hiding content or changing its reading position. */
export function usePaperArrival() {
  const collectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const collection = collectionRef.current;
    if (!collection || !("IntersectionObserver" in window)) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const running = new Map<Element, Animation>();
    const cancelAnimations = () => {
      running.forEach((animation) => animation.cancel());
      running.clear();
    };
    const stopWhenUnavailable = () => {
      if (document.hidden || reducedMotion.matches) cancelAnimations();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) {
            running.get(entry.target)?.cancel();
            running.delete(entry.target);
            continue;
          }

          if (entry.target.hasAttribute("data-paper-settled")) continue;
          entry.target.setAttribute("data-paper-settled", "true");
          if (document.hidden || reducedMotion.matches) continue;

          const animation = entry.target.animate(
            [
              {
                transform: "perspective(1200px) rotateX(3deg) translateY(12px)",
                opacity: 0.85,
              },
              {
                transform: "perspective(1200px) rotateX(0deg) translateY(0)",
                opacity: 1,
              },
            ],
            { duration: 620, easing: "cubic-bezier(0.16, 1, 0.3, 1)" },
          );
          running.set(entry.target, animation);
          animation.onfinish = () => running.delete(entry.target);
        }
      },
      { threshold: 0.12 },
    );

    collection
      .querySelectorAll(".project-sheet")
      .forEach((sheet) => observer.observe(sheet));
    document.addEventListener("visibilitychange", stopWhenUnavailable);
    reducedMotion.addEventListener("change", stopWhenUnavailable);

    return () => {
      observer.disconnect();
      cancelAnimations();
      document.removeEventListener("visibilitychange", stopWhenUnavailable);
      reducedMotion.removeEventListener("change", stopWhenUnavailable);
    };
  }, []);

  return collectionRef;
}

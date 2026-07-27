"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { gsap, registerGsap } from "@/lib/gsap";
import { COLORS, LOADER_SESSION_KEY, MOTION } from "@/lib/constants";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface LoadingScreenProps {
  onComplete: () => void;
}

/** Five parallelograms from MHD_LOGOS_FAVICON-BAR — split for per-bar color */
const BAR_PATHS = [
  "M122.1,34.64L52.27,104.47H0L69.83,34.64h52.27Z",
  "M126.91,40.69L57.08,110.52h52.27l69.83-69.83h-52.27Z",
  "M195.8,34.64l-69.83,69.83h52.27l69.83-69.83h-52.27Z",
  "M345.68,0h-52.27l-104.45,104.48h52.27L345.68,0Z",
  "M321.78,34.64l-69.83,69.83h52.27l69.83-69.83h-52.27Z",
] as const;

function getNavLogoRect() {
  const target = document.querySelector<HTMLElement>("[data-nav-logo]");
  return target?.getBoundingClientRect() ?? null;
}

/**
 * Loader (~5s):
 * black → bars fade in (MED) → each bar flips to LIGHT left→right →
 * pause → invert bg → logo FLIPs to exact nav logo slot → seamless handoff
 */
export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const markRef = useRef<HTMLDivElement>(null);
  const barsRef = useRef<(SVGPathElement | null)[]>([]);
  const reduced = usePrefersReducedMotion();
  const [done, setDone] = useState(false);

  useLayoutEffect(() => {
    if (done) return;

    if (reduced) {
      sessionStorage.setItem(LOADER_SESSION_KEY, "true");
      onComplete();
      setDone(true);
      return;
    }

    registerGsap();
    const root = rootRef.current;
    const backdrop = backdropRef.current;
    const mark = markRef.current;
    const bars = barsRef.current.filter(Boolean) as SVGPathElement[];
    if (!root || !backdrop || !mark || bars.length !== 5) return;

    const ctx = gsap.context(() => {
      const finish = () => {
        sessionStorage.setItem(LOADER_SESSION_KEY, "true");
        onComplete();
        setDone(true);
      };

      const tl = gsap.timeline({
        defaults: { ease: MOTION.ease },
      });

      // Lock starting size in pixels so later tweens never unit-convert / jump
      const startWidth = Math.min(window.innerWidth * 0.56, 280);

      gsap.set(mark, {
        position: "fixed",
        left: window.innerWidth / 2,
        top: window.innerHeight / 2,
        xPercent: -50,
        yPercent: -50,
        x: 0,
        y: 0,
        scale: 1,
        width: startWidth,
      });

      gsap.set(bars, {
        fill: COLORS.surface,
        opacity: 0,
      });

      // 1. Bars appear (~0.9s)
      tl.to(bars, {
        opacity: 1,
        duration: 0.6,
        stagger: 0.07,
      });

      // 2. One bar at a time: MED → LIGHT (~1.7s)
      tl.to(
        bars,
        {
          fill: COLORS.light,
          duration: 0.4,
          stagger: 0.32,
          ease: MOTION.easeInOut,
        },
        "+=0.2"
      );

      // 3. Hold (~0.5s)
      tl.to({}, { duration: 0.5 });

      // 4. Invert background; bars go dark (~0.85s)
      tl.to(backdrop, {
        backgroundColor: COLORS.light,
        duration: 0.85,
        ease: MOTION.easeInOut,
      });

      tl.to(
        bars,
        {
          fill: COLORS.deep,
          duration: 0.55,
          ease: MOTION.easeInOut,
        },
        "<+=0.2"
      );

      // 5. Seamless FLIP into nav logo
      //    Pin current on-screen pixels (no visual change), then tween size/pos
      tl.add(() => {
        const from = mark.getBoundingClientRect();
        gsap.set(mark, {
          left: from.left,
          top: from.top,
          width: from.width,
          xPercent: 0,
          yPercent: 0,
          x: 0,
          y: 0,
          scale: 1,
        });
      }, "<+=0.15");

      tl.to(mark, {
        left: () => getNavLogoRect()?.left ?? 40,
        top: () => getNavLogoRect()?.top ?? 28,
        width: () => getNavLogoRect()?.width ?? 72,
        duration: 1.05,
        ease: MOTION.easeInOut,
      });

      // 6. Fade backdrop only — mark stays put for seamless handoff
      tl.to(
        backdrop,
        {
          opacity: 0,
          duration: 0.35,
          ease: MOTION.easeInOut,
          onComplete: finish,
        },
        "+=0.08"
      );
    }, root);

    return () => ctx.revert();
  }, [onComplete, reduced, done]);

  if (done) return null;

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[100]"
      aria-busy="true"
      aria-label="Loading"
    >
      <div
        ref={backdropRef}
        className="absolute inset-0 bg-brand-deep"
        aria-hidden
      />
      <div
        ref={markRef}
        className="z-[101] will-change-transform"
      >
        <svg
          viewBox="0 0 374.05 110.52"
          className="block h-auto w-full"
          aria-hidden
        >
          {BAR_PATHS.map((d, i) => (
            <path
              key={i}
              ref={(el) => {
                barsRef.current[i] = el;
              }}
              d={d}
              fill={COLORS.surface}
            />
          ))}
        </svg>
      </div>
    </div>
  );
}

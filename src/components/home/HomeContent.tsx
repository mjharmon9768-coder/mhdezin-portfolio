"use client";

import { useEffect, useRef } from "react";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { FEATURED_PROJECTS } from "@/lib/projects";
import { TAGLINE, MOTION } from "@/lib/constants";
import { gsap, registerGsap } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useIntroReady } from "@/components/providers/IntroProvider";
import { useProjectOverlay } from "@/components/projects/ProjectOverlay";

export function HomeContent() {
  const heroRef = useRef<HTMLHeadingElement>(null);
  const depthRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const { introReady } = useIntroReady();
  const { openProject } = useProjectOverlay();

  // Hide until post-loader entrance (avoids flash at rest during handoff)
  useEffect(() => {
    const hero = heroRef.current;
    const cardsRoot = cardsRef.current;
    if (!hero || !cardsRoot) return;
    const cards = cardsRoot.querySelectorAll<HTMLElement>("[data-featured-card]");

    if (reduced) {
      gsap.set([hero, ...cards], { opacity: 1, x: 0 });
      return;
    }

    gsap.set(hero, { x: "28vw", opacity: 0 });
    gsap.set(cards, { x: "-18vw", opacity: 0 });
  }, [reduced]);

  // Post-loader entrance: hero from right, cards from left (staggered) + soft bounce
  useEffect(() => {
    if (!introReady || reduced) return;

    const hero = heroRef.current;
    const cardsRoot = cardsRef.current;
    if (!hero || !cardsRoot) return;

    const cards = cardsRoot.querySelectorAll<HTMLElement>("[data-featured-card]");
    registerGsap();

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: MOTION.bounce } });

      tl.fromTo(
        hero,
        { x: "28vw", opacity: 0 },
        { x: 0, opacity: 1, duration: 0.95 }
      );

      tl.fromTo(
        cards,
        { x: "-18vw", opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.14,
        },
        "-=0.45"
      );
    }, depthRef);

    return () => ctx.revert();
  }, [introReady, reduced]);

  // Scroll exit: hero + cards rise off-screen in staggered rhythm
  useEffect(() => {
    if (reduced) return;
    registerGsap();

    const hero = heroRef.current;
    const depth = depthRef.current;
    const cardsRoot = cardsRef.current;
    if (!hero || !depth || !cardsRoot) return;

    const cards = cardsRoot.querySelectorAll<HTMLElement>("[data-featured-card]");

    const ctx = gsap.context(() => {
      const exit = gsap.timeline({
        scrollTrigger: {
          trigger: depth,
          start: "top top",
          end: "bottom top",
          scrub: 0.65,
        },
      });

      // Hero leaves first
      exit.to(
        hero,
        {
          y: "-55vh",
          opacity: 0,
          ease: "none",
        },
        0
      );

      // Cards follow upward, staggered left → right
      exit.to(
        cards,
        {
          y: "-60vh",
          opacity: 0,
          ease: "none",
          stagger: {
            each: 0.07,
            from: "start",
          },
        },
        0.06
      );

      gsap.to(depth.querySelector("[data-parallax-bg]"), {
        yPercent: 18,
        ease: "none",
        scrollTrigger: {
          trigger: depth,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, depth);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      id="home"
      ref={depthRef}
      className="relative flex min-h-screen scroll-mt-24 flex-col overflow-hidden bg-brand-light pt-16 text-brand-deep md:pt-[4.75rem]"
    >
      <div
        data-parallax-bg
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.35]"
        style={{
          backgroundImage:
            "radial-gradient(ellipse at 50% 40%, rgba(64,64,74,0.12), transparent 60%)",
        }}
      />

      <h1
        ref={heroRef}
        className="relative z-0 -mt-1 w-full shrink-0 whitespace-nowrap text-center font-gothic-hero text-hero font-xxbold uppercase leading-none tracking-hero text-brand-mute will-change-transform"
      >
        {TAGLINE}
      </h1>

      <div className="relative z-10 flex flex-1 items-center justify-center px-6 pb-10 md:px-10 md:pb-14">
        <div
          ref={cardsRef}
          className="flex w-full max-w-6xl flex-col items-center gap-10 md:flex-row md:items-end md:justify-center md:gap-12 lg:gap-14"
        >
          {FEATURED_PROJECTS.map((project) => (
            <div
              key={project.slug}
              data-featured-card
              className="w-[min(100%,200px)] overflow-visible will-change-transform md:w-[210px] lg:w-[220px]"
            >
              <ProjectCard
                project={project}
                skipEntrance
                onSelect={openProject}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

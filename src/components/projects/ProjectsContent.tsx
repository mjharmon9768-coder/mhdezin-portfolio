"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { GALLERY_PROJECTS } from "@/lib/projects";
import { gsap, registerGsap } from "@/lib/gsap";
import { MOTION } from "@/lib/constants";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useProjectOverlay } from "@/components/projects/ProjectOverlay";

const pad = (n: number) => String(n).padStart(2, "0");

function cardScale(distance: number) {
  if (distance === 0) return { w: 268, h: 342 };
  if (distance === 1) return { w: 232, h: 291 };
  return { w: 208, h: 239 };
}

export function ProjectsContent() {
  const rootRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const slotRefs = useRef<(HTMLDivElement | null)[]>([]);
  const currentIndexRef = useRef(0);
  const wheelAccumRef = useRef(0);
  const wheelLockRef = useRef(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const reduced = usePrefersReducedMotion();
  const { openProject } = useProjectOverlay();
  const total = GALLERY_PROJECTS.length;

  currentIndexRef.current = currentIndex;

  const goTo = useCallback(
    (index: number) => {
      setCurrentIndex(Math.max(0, Math.min(total - 1, index)));
    },
    [total]
  );

  const prev = useCallback(() => goTo(currentIndex - 1), [currentIndex, goTo]);
  const next = useCallback(() => goTo(currentIndex + 1), [currentIndex, goTo]);

  // Side-scroll mice / trackpad horizontal wheel → carousel
  useEffect(() => {
    const carousel = carouselRef.current;
    const root = rootRef.current;
    if (!carousel || !root) return;

    const THRESHOLD = 36;
    const COOLDOWN_MS = 900;

    const onWheel = (e: WheelEvent) => {
      const rect = root.getBoundingClientRect();
      const inView = rect.top < window.innerHeight * 0.85 && rect.bottom > window.innerHeight * 0.15;
      if (!inView) return;

      let dx = e.deltaX;
      if (e.shiftKey && Math.abs(e.deltaY) > Math.abs(dx)) {
        dx = e.deltaY;
      }

      const horizontal =
        Math.abs(dx) > Math.abs(e.deltaY) || (e.shiftKey && Math.abs(dx) > 0);
      if (!horizontal || Math.abs(dx) < 1) return;

      e.preventDefault();
      e.stopPropagation();

      if (wheelLockRef.current) return;

      wheelAccumRef.current += dx;

      if (wheelAccumRef.current >= THRESHOLD) {
        wheelAccumRef.current = 0;
        if (currentIndexRef.current < total - 1) {
          goTo(currentIndexRef.current + 1);
          wheelLockRef.current = true;
          window.setTimeout(() => {
            wheelLockRef.current = false;
          }, COOLDOWN_MS);
        }
      } else if (wheelAccumRef.current <= -THRESHOLD) {
        wheelAccumRef.current = 0;
        if (currentIndexRef.current > 0) {
          goTo(currentIndexRef.current - 1);
          wheelLockRef.current = true;
          window.setTimeout(() => {
            wheelLockRef.current = false;
          }, COOLDOWN_MS);
        }
      }
    };

    carousel.addEventListener("wheel", onWheel, { passive: false });
    return () => carousel.removeEventListener("wheel", onWheel);
  }, [goTo, total]);

  // Hide title + cards until entrance (matches Home / About)
  useEffect(() => {
    const title = titleRef.current;
    const root = rootRef.current;
    if (!title || !root) return;

    const cards = root.querySelectorAll<HTMLElement>("[data-project-card]");

    if (reduced) {
      gsap.set([title, ...cards], { opacity: 1, x: 0, y: 0 });
      return;
    }

    gsap.set(title, { x: "28vw", opacity: 0 });
    gsap.set(cards, { opacity: 0 });
  }, [reduced]);

  // Center active card in track
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const frame = requestAnimationFrame(() => {
      const slot = slotRefs.current[currentIndex];
      const parent = track.parentElement;
      if (!slot || !parent) return;

      registerGsap();
      const x =
        parent.clientWidth / 2 - (slot.offsetLeft + slot.offsetWidth / 2);

      if (reduced) {
        gsap.set(track, { x });
        return;
      }

      gsap.to(track, {
        x,
        duration: 1.25,
        ease: "power2.inOut",
      });
    });

    return () => cancelAnimationFrame(frame);
  }, [currentIndex, reduced]);

  // Title + cards: bounce entrance (reversible), exit only while leaving the section
  useEffect(() => {
    if (reduced) return;
    registerGsap();
    const root = rootRef.current;
    const title = titleRef.current;
    if (!root || !title) return;

    const ctx = gsap.context(() => {
      const enter = gsap.timeline({
        defaults: { ease: MOTION.bounce },
        scrollTrigger: {
          trigger: root,
          start: "top 72%",
          end: "bottom 20%",
          toggleActions: "play reverse play reverse",
        },
      });

      enter.fromTo(
        title,
        { x: "28vw", opacity: 0 },
        { x: 0, opacity: 1, duration: 0.95 },
        0
      );

      enter.fromTo(
        "[data-project-card]",
        { opacity: 0 },
        {
          opacity: 1,
          duration: 1.1,
          stagger: 0.1,
          ease: MOTION.ease,
        },
        0.12
      );

      // Exit only as Projects scrolls away toward Contact — not while viewing it
      const exit = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "bottom bottom",
          end: "bottom top",
          scrub: 0.65,
        },
      });

      exit.to(
        title,
        {
          y: "-55vh",
          opacity: 0,
          ease: "none",
        },
        0
      );

      exit.to(
        "[data-project-card]",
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

      exit.to(
        "[data-slider-item]",
        {
          y: "-60vh",
          opacity: 0,
          ease: "none",
          stagger: {
            each: 0.05,
            from: "start",
          },
        },
        0.18
      );
    }, root);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      id="projects"
      ref={rootRef}
      className="relative flex min-h-screen scroll-mt-24 flex-col overflow-hidden bg-brand-light pt-16 text-brand-deep md:pt-[4.75rem]"
    >
      <h1
        ref={titleRef}
        className="relative z-0 -mt-1 w-full shrink-0 whitespace-nowrap text-center font-gothic-wide text-[clamp(4rem,30vw,480px)] font-xxbold uppercase leading-[0.82] tracking-[-0.03em] text-brand-mute/70 will-change-transform"
      >
        PROJECTS
      </h1>

      <div
        ref={carouselRef}
        className="relative z-10 -mt-[3vh] shrink-0 px-4 pb-28 md:-mt-[4vh] md:px-8 md:pb-32"
      >
        {/* Carousel — fixed height prevents vertical shift on slide change; generous padding keeps hover scale inside the mask */}
        <div
          className="relative mx-auto -my-6 w-full max-w-[100vw] overflow-visible px-6 py-12 md:px-10 md:py-14"
          style={{
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)",
            maskImage:
              "linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)",
          }}
        >
          <div
            ref={trackRef}
            className="flex h-[342px] items-end justify-center gap-3 overflow-visible will-change-transform md:gap-5"
          >
            {GALLERY_PROJECTS.map((project, i) => {
              const distance = Math.abs(i - currentIndex);
              const { w, h } = cardScale(distance);
              const isActive = i === currentIndex;

              return (
                <div
                  key={project.slug}
                  ref={(el) => {
                    slotRefs.current[i] = el;
                  }}
                  data-project-card
                  className="relative shrink-0 overflow-visible transition-[width,height] duration-[1250ms] ease-[cubic-bezier(0.45,0,0.55,1)]"
                  style={{ width: w, height: h }}
                >
                  <ProjectCard
                    project={project}
                    onSelect={openProject}
                    skipEntrance
                    fill
                    className={`h-full transition-opacity duration-500 ${
                      isActive ? "opacity-100" : "opacity-90"
                    }`}
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* Slider / page counter */}
        <div
          data-projects-slider
          className="mx-auto mt-8 flex w-full max-w-xl items-center gap-5 will-change-transform md:mt-10 md:max-w-2xl md:gap-6"
        >
          <button
            type="button"
            onClick={prev}
            disabled={currentIndex === 0}
            aria-label="Previous project"
            data-slider-item
            className="font-gothic-wide text-4xl font-bold leading-none text-brand-accent transition-opacity will-change-transform disabled:opacity-30 md:text-5xl"
          >
            ‹
          </button>

          <div className="flex flex-1 items-center gap-4 md:gap-5">
            <span
              data-slider-item
              className="w-10 shrink-0 text-right font-gothic-wide text-base font-bold tracking-[0.12em] text-brand-mute will-change-transform md:w-11 md:text-lg"
            >
              {pad(1)}
            </span>

            <div data-slider-item className="flex flex-1 items-center will-change-transform">
              <span
                aria-hidden
                className="h-px flex-1 bg-brand-mute/60"
              />
              <span className="mx-4 shrink-0 font-gothic-wide text-5xl font-bold leading-none tracking-[0.04em] text-brand-deep md:mx-5 md:text-6xl">
                {pad(currentIndex + 1)}
              </span>
              <span
                aria-hidden
                className="h-px flex-1 bg-brand-mute/60"
              />
            </div>

            <span
              data-slider-item
              className="w-10 shrink-0 font-gothic-wide text-base font-bold tracking-[0.12em] text-brand-mute will-change-transform md:w-11 md:text-lg"
            >
              {pad(total)}
            </span>
          </div>

          <button
            type="button"
            onClick={next}
            disabled={currentIndex === total - 1}
            aria-label="Next project"
            data-slider-item
            className="font-gothic-wide text-4xl font-bold leading-none text-brand-accent transition-opacity will-change-transform disabled:opacity-30 md:text-5xl"
          >
            ›
          </button>
        </div>
      </div>
    </section>
  );
}

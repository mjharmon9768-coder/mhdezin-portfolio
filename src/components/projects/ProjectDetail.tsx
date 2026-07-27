"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  getAdjacentProjects,
  getProject,
  type Project,
} from "@/lib/projects";
import { gsap, registerGsap } from "@/lib/gsap";
import { MOTION } from "@/lib/constants";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface ProjectDetailProps {
  slug: string;
}

export function ProjectDetail({ slug }: ProjectDetailProps) {
  const project = getProject(slug);
  const { prev, next, index } = getAdjacentProjects(slug);
  const [slide, setSlide] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  const images = project
    ? [project.image, ...(project.gallery ?? [])]
    : [];

  const goTo = useCallback(
    (nextIndex: number) => {
      if (!images.length) return;
      const clamped = (nextIndex + images.length) % images.length;
      const stage = stageRef.current;
      if (!stage || reduced) {
        setSlide(clamped);
        return;
      }

      registerGsap();
      const current = stage.querySelector("[data-slide-current]") as HTMLElement | null;
      const incoming = stage.querySelector("[data-slide-next]") as HTMLElement | null;
      if (!current || !incoming) {
        setSlide(clamped);
        return;
      }

      incoming.querySelector("img")!.src = images[clamped];
      gsap.set(incoming, { opacity: 0, scale: 1.05, xPercent: 8 });
      gsap
        .timeline({
          defaults: { ease: MOTION.easeInOut },
          onComplete: () => setSlide(clamped),
        })
        .to(current, { opacity: 0, scale: 0.94, xPercent: -6, duration: 0.7 }, 0)
        .to(incoming, { opacity: 1, scale: 1, xPercent: 0, duration: 0.85 }, 0.05);
    },
    [images, reduced]
  );

  useEffect(() => {
    if (reduced || !project) return;
    registerGsap();
    const ctx = gsap.context(() => {
      gsap.from("[data-detail-reveal]", {
        opacity: 0,
        y: 28,
        stagger: 0.1,
        duration: 0.85,
        ease: MOTION.ease,
      });
    });
    return () => ctx.revert();
  }, [project, reduced]);

  if (!project) return null;

  const total = images.length;
  const progress = total > 1 ? ((slide + 1) / total) * 100 : 100;

  return (
    <main className="relative min-h-screen bg-brand-light text-brand-deep">
      <section className="px-8 pb-28 pt-16 md:px-16 md:pt-20">
        <Link
          data-detail-reveal
          href="/projects"
          className="font-gothic text-xs uppercase tracking-[0.22em] text-brand-mute transition hover:text-brand-accent"
        >
          Projects
        </Link>
        <h1
          data-detail-reveal
          className="mt-4 font-gothic-tall text-4xl uppercase tracking-[0.08em] md:text-6xl"
        >
          {project.title}
        </h1>
        <p
          data-detail-reveal
          className="mt-4 max-w-xl text-base leading-relaxed text-brand-surface"
        >
          {project.shortDescription}
        </p>

        <div
          ref={stageRef}
          data-detail-reveal
          className="relative mt-12 aspect-[16/10] w-full overflow-hidden bg-brand-mute/20"
        >
          <div data-slide-current className="absolute inset-0 will-change-transform">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={images[slide]}
              alt={project.imageAlt}
              className="h-full w-full object-cover"
            />
          </div>
          <div
            data-slide-next
            className="pointer-events-none absolute inset-0 opacity-0 will-change-transform"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="" className="h-full w-full object-cover" />
          </div>
        </div>
      </section>

      {/* Bottom pagination */}
      <footer className="fixed bottom-0 left-16 right-0 z-30 border-t border-brand-deep/10 bg-brand-light/90 px-8 py-5 backdrop-blur-sm md:left-20 md:px-16">
        <div className="flex items-end justify-between gap-6">
          <div className="flex items-baseline gap-3">
            <span className="font-gothic-tall text-4xl uppercase tabular-nums md:text-5xl">
              {String(slide + 1).padStart(2, "0")}
            </span>
            <span className="font-gothic text-xs uppercase tracking-[0.2em] text-brand-mute">
              / {String(total).padStart(2, "0")}
            </span>
          </div>

          <div className="mx-4 hidden h-px flex-1 bg-brand-mute/40 sm:block">
            <div
              className="h-px bg-brand-accent transition-[width] duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => goTo(slide - 1)}
              className="font-gothic text-xs uppercase tracking-[0.2em] text-brand-surface transition hover:text-brand-accent"
              aria-label="Previous image"
            >
              Prev
            </button>
            <button
              type="button"
              onClick={() => goTo(slide + 1)}
              className="font-gothic text-xs uppercase tracking-[0.2em] text-brand-surface transition hover:text-brand-accent"
              aria-label="Next image"
            >
              Next
            </button>
            {prev && (
              <Link
                href={prev.href}
                className="hidden font-gothic text-xs uppercase tracking-[0.2em] text-brand-mute transition hover:text-brand-accent md:inline"
              >
                ← {prev.title}
              </Link>
            )}
            {next && (
              <Link
                href={next.href}
                className="hidden font-gothic text-xs uppercase tracking-[0.2em] text-brand-mute transition hover:text-brand-accent md:inline"
              >
                {next.title} →
              </Link>
            )}
          </div>
        </div>
        <p className="mt-2 font-gothic text-[10px] uppercase tracking-[0.25em] text-brand-mute">
          Project {String(index + 1).padStart(2, "0")}
        </p>
      </footer>
    </main>
  );
}

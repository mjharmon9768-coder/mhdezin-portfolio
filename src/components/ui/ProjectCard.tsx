"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import type { Project } from "@/lib/projects";
import { gsap, registerGsap } from "@/lib/gsap";
import { MOTION } from "@/lib/constants";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface ProjectCardProps {
  project: Project;
  onSelect?: (project: Project) => void;
  className?: string;
  /** Skip built-in scroll entrance (parent drives animation) */
  skipEntrance?: boolean;
  /** Fill parent height (carousel slots) instead of fixed aspect ratio */
  fill?: boolean;
}

export function ProjectCard({
  project,
  onSelect,
  className = "",
  skipEntrance = false,
  fill = false,
}: ProjectCardProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced || skipEntrance) return;
    registerGsap();
    const el = wrapRef.current;
    if (!el) return;

    gsap.fromTo(
      el,
      { opacity: 0, y: 48 },
      {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: MOTION.ease,
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          once: true,
        },
      }
    );
  }, [reduced, skipEntrance]);

  const inner = (
    <div className="relative h-full w-full overflow-hidden bg-brand-mute/30">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={project.image}
        alt={project.imageAlt}
        loading="lazy"
        className="h-full w-full object-cover transition-[filter,transform] duration-500 ease-out group-hover:grayscale group-hover:blur-[3px]"
      />
      <div className="absolute inset-0 bg-brand-deep/0 transition-colors duration-500 group-hover:bg-brand-deep/40" />

      {/* Title band — centered, slides in from left on hover */}
      <div className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 overflow-hidden">
        <div className="w-full -translate-x-full bg-brand-accent px-4 py-5 will-change-transform transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 md:px-5 md:py-6">
          <div className="flex flex-col items-end text-right">
            <p className="font-gothic text-sm font-bold uppercase leading-tight tracking-[0.08em] text-brand-light md:text-base">
              {project.title}
            </p>
            <p className="mt-0.5 font-gothic-wide text-[9px] font-bold uppercase leading-snug tracking-[0.16em] text-brand-light/70 md:text-[10px]">
              {project.subtitle}
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  const shell = fill
    ? "group relative z-0 block h-full w-full origin-center cursor-pointer overflow-hidden rounded-[3px] shadow-none transition-[transform,box-shadow] duration-300 ease-out hover:z-20 hover:-translate-y-1 hover:scale-[1.25] hover:shadow-[0_6px_14px_rgba(5,5,20,0.32)]"
    : "group relative z-0 block aspect-[3/4] w-full origin-center cursor-pointer overflow-hidden rounded-[3px] shadow-none transition-[transform,box-shadow] duration-300 ease-out hover:z-20 hover:-translate-y-1 hover:scale-[1.25] hover:shadow-[0_6px_14px_rgba(5,5,20,0.32)]";

  return (
    <div ref={wrapRef} className={`${fill ? "h-full" : ""} ${className}`}>
      {onSelect ? (
        <button
          type="button"
          onClick={() => onSelect(project)}
          aria-label={project.title}
          className={`${shell} w-full text-left`}
        >
          {inner}
        </button>
      ) : (
        <Link href={project.href} aria-label={project.title} className={shell}>
          {inner}
        </Link>
      )}
    </div>
  );
}

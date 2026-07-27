"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import type { Project, ProjectSlide } from "@/lib/projects";
import { gsap, registerGsap } from "@/lib/gsap";
import { MOTION } from "@/lib/constants";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useLenis } from "@/components/providers/SmoothScroll";
import { ImageZoomLens } from "@/components/ui/ImageZoomLens";
import { ProjectVideo } from "@/components/ui/ProjectVideo";

type ProjectOverlayContextValue = {
  openProject: (project: Project) => void;
};

const ProjectOverlayContext = createContext<ProjectOverlayContextValue>({
  openProject: () => {},
});

export function useProjectOverlay() {
  return useContext(ProjectOverlayContext);
}

const pad = (n: number) => String(n).padStart(2, "0");

function toSlides(project: Project): ProjectSlide[] {
  if (project.slides?.length) return project.slides;
  return [
    { src: project.image },
    ...(project.gallery ?? []).map((src) => ({ src })),
  ];
}

export function ProjectOverlayProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [project, setProject] = useState<Project | null>(null);
  const [slide, setSlide] = useState(0);
  const panelRef = useRef<HTMLDivElement>(null);
  const scrimRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLDivElement>(null);
  const closingRef = useRef(false);
  const reduced = usePrefersReducedMotion();
  const { lenis } = useLenis();

  const slides = project ? toSlides(project) : [];
  const total = slides.length;
  const active = slides[slide];

  const openProject = useCallback((p: Project) => {
    closingRef.current = false;
    setSlide(0);
    setProject(p);
  }, []);

  const close = useCallback(() => {
    if (closingRef.current) return;

    const panel = panelRef.current;
    const scrim = scrimRef.current;

    if (reduced || !panel || !scrim) {
      setProject(null);
      return;
    }

    closingRef.current = true;
    registerGsap();
    gsap
      .timeline({
        defaults: { ease: MOTION.easeInOut },
        onComplete: () => {
          closingRef.current = false;
          setProject(null);
        },
      })
      .to(panel, { opacity: 0, y: 24, scale: 0.98, duration: 0.35 }, 0)
      .to(scrim, { opacity: 0, duration: 0.4 }, 0.05);
  }, [reduced]);

  // Entrance animation
  useEffect(() => {
    if (!project || reduced) return;
    const panel = panelRef.current;
    const scrim = scrimRef.current;
    if (!panel || !scrim) return;

    registerGsap();
    const ctx = gsap.context(() => {
      gsap.fromTo(scrim, { opacity: 0 }, { opacity: 1, duration: 0.45, ease: "power2.out" });
      gsap.fromTo(
        panel,
        { opacity: 0, y: 48, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 0.65, ease: MOTION.ease, delay: 0.08 }
      );
    });

    return () => ctx.revert();
  }, [project, reduced]);

  // Lock page scroll while open
  useEffect(() => {
    if (!project) return;
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    return () => {
      lenis?.start();
      document.documentElement.style.overflow = "";
    };
  }, [project, lenis]);

  // Escape to close
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") setSlide((s) => (s + 1) % total);
      if (e.key === "ArrowLeft") setSlide((s) => (s - 1 + total) % total);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [project, close, total]);

  const goTo = useCallback(
    (nextIndex: number) => {
      if (!total) return;
      const clamped = (nextIndex + total) % total;
      if (clamped === slide) return;

      const stage = stageRef.current;
      const involvesVideo =
        Boolean(slides[slide]?.videoSrc) || Boolean(slides[clamped]?.videoSrc);
      // nextIndex is pre-wrap (e.g. -1 / total) so sign indicates direction
      const goingForward = nextIndex > slide;

      if (!stage || reduced || involvesVideo) {
        setSlide(clamped);
        return;
      }

      registerGsap();
      const current = stage.querySelector<HTMLElement>("[data-slide-current]");
      const incoming = stage.querySelector<HTMLElement>("[data-slide-next]");
      const incomingImg = incoming?.querySelector("img");
      if (!current || !incoming || !incomingImg) {
        setSlide(clamped);
        return;
      }

      incomingImg.src = slides[clamped].src;
      incomingImg.className = [
        "h-auto w-auto max-h-full object-contain shadow-[0_18px_50px_rgba(5,5,20,0.28)]",
        slides[clamped].imageClassName ||
          (slides[clamped].imageStyle ? "" : "max-w-full"),
      ]
        .filter(Boolean)
        .join(" ");
      const style = slides[clamped].imageStyle;
      incomingImg.style.cssText = style
        ? Object.entries(style)
            .map(([k, v]) => {
              const prop = k.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`);
              return `${prop}:${v}`;
            })
            .join(";")
        : "";

      const enterFrom = goingForward ? 6 : -6;
      const exitTo = goingForward ? -4 : 4;

      gsap.set(incoming, { opacity: 0, scale: 1.04, xPercent: enterFrom });
      const tl = gsap
        .timeline({
          defaults: { ease: MOTION.easeInOut },
          onComplete: () => setSlide(clamped),
        })
        .to(
          current,
          { opacity: 0, scale: 0.96, xPercent: exitTo, duration: 0.55 },
          0
        )
        .to(incoming, { opacity: 1, scale: 1, xPercent: 0, duration: 0.65 }, 0.05);

      if (captionRef.current) {
        tl.to(captionRef.current, { opacity: 0, duration: 0.3 }, 0);
      }
    },
    [slides, total, reduced, slide]
  );

  // Reset slide transforms after state settles
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const current = stage.querySelector<HTMLElement>("[data-slide-current]");
    const incoming = stage.querySelector<HTMLElement>("[data-slide-next]");
    if (current) gsap.set(current, { opacity: 1, scale: 1, xPercent: 0 });
    if (incoming) gsap.set(incoming, { opacity: 0 });
    if (captionRef.current) {
      gsap.fromTo(
        captionRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.45, ease: "power2.out" }
      );
    }
  }, [slide]);

  return (
    <ProjectOverlayContext.Provider value={{ openProject }}>
      {children}

      {project && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 md:p-8"
        >
          {/* Scrim */}
          <div
            ref={scrimRef}
            className="absolute inset-0 bg-brand-deep/60 backdrop-blur-md"
            onClick={close}
            aria-hidden
          />

          {/* Panel — storyboard: light gray, header split left/right, poster centered */}
          <div
            ref={panelRef}
            className="relative flex h-[calc(100vh-2rem)] max-h-[calc(100vh-2rem)] w-full max-w-6xl flex-col overflow-hidden rounded-[3px] bg-brand-light shadow-[0_40px_120px_rgba(5,5,20,0.5)] will-change-transform md:h-[calc(100vh-4rem)] md:max-h-[calc(100vh-4rem)]"
          >
            <button
              type="button"
              onClick={close}
              aria-label="Close project"
              className="group absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center md:right-5 md:top-5"
            >
              <span className="relative block h-5 w-5">
                <span className="absolute left-0 top-1/2 h-[2.5px] w-full -translate-y-1/2 rotate-45 bg-brand-deep transition-colors group-hover:bg-brand-accent" />
                <span className="absolute left-0 top-1/2 h-[2.5px] w-full -translate-y-1/2 -rotate-45 bg-brand-deep transition-colors group-hover:bg-brand-accent" />
              </span>
            </button>

            {/* Header — title/role/date left, description directly beside it with accent rule */}
            <div className="flex shrink-0 flex-col gap-5 px-6 pt-6 md:flex-row md:gap-7 md:px-10 md:pt-8 md:pr-16">
              <div className="shrink-0 md:w-[34%]">
                <h2 className="font-gothic text-2xl font-bold uppercase leading-none tracking-[0.04em] text-brand-deep md:text-3xl">
                  {project.title}
                </h2>
                {project.role && (
                  <p className="mt-3 font-gothic text-sm font-bold text-brand-accent md:text-base">
                    {project.role}
                  </p>
                )}
              </div>

              <p className="flex-1 border-l-2 border-brand-accent pl-4 font-body text-[13px] leading-relaxed text-brand-surface md:pl-5 md:text-sm">
                {project.description ?? project.shortDescription}
              </p>
            </div>

            {/* Slide stage — grows into leftover space only; never covers caption/pagination */}
            <div
              ref={stageRef}
              className="relative mx-auto mt-4 min-h-0 w-full max-w-full flex-1 px-5 md:mt-5 md:px-8"
            >
                <div
                  data-slide-current
                  className="absolute inset-0 flex items-center justify-center will-change-transform"
                >
                  {active &&
                    (active.videoSrc ? (
                      <ProjectVideo
                        key={`${slide}-${active.videoSrc}`}
                        src={active.videoSrc}
                        poster={active.src}
                        title={active.title ?? project.imageAlt}
                        loop={active.loop}
                      />
                    ) : (
                      <ImageZoomLens
                        key={`${slide}-${active.src}`}
                        src={active.src}
                        detailSrc={active.detailSrc}
                        alt={active.title ?? project.imageAlt}
                        imageClassName={active.imageClassName}
                        imageStyle={active.imageStyle}
                      />
                    ))}
                </div>
                <div
                  data-slide-next
                  className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 will-change-transform"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    alt=""
                    className="h-auto w-auto max-h-full max-w-full object-contain shadow-[0_18px_50px_rgba(5,5,20,0.28)]"
                  />
                </div>
            </div>

            {/* Slide caption — bold lead-in, optional visual subtitle, description */}
            <div
              ref={captionRef}
              className="mx-auto mt-4 min-h-[2.75rem] w-full max-w-3xl shrink-0 px-6 text-left md:mt-5 md:px-10"
            >
              {(active?.title || active?.subtitle || active?.caption) && (
                <div className="font-body text-[13px] leading-relaxed text-brand-surface md:text-sm">
                  {(active?.title || active?.subtitle) && (
                    <p className="text-brand-deep">
                      {active?.title && (
                        <strong className="font-bold">{active.title}</strong>
                      )}
                      {active?.title && active?.subtitle && " — "}
                      {active?.subtitle && (
                        <span className="font-semibold">{active.subtitle}</span>
                      )}
                    </p>
                  )}
                  {active?.caption && (
                    <p className={active?.title || active?.subtitle ? "mt-1" : undefined}>
                      {active.caption}
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Pagination — match projects page slider type */}
            <div className="mx-auto flex w-full max-w-xl shrink-0 items-center gap-5 px-6 pb-6 pt-4 md:max-w-2xl md:gap-6 md:pb-8 md:pt-5">
              <button
                type="button"
                onClick={() => goTo(slide - 1)}
                disabled={total < 2}
                aria-label="Previous slide"
                className="font-gothic-wide text-4xl font-bold leading-none text-brand-accent transition-opacity disabled:opacity-30 md:text-5xl"
              >
                ‹
              </button>

              <div className="flex flex-1 items-center gap-4 md:gap-5">
                <span className="w-10 shrink-0 text-right font-gothic-wide text-base font-bold tracking-[0.12em] text-brand-mute md:w-11 md:text-lg">
                  {pad(1)}
                </span>

                <div className="flex flex-1 items-center">
                  <span aria-hidden className="h-px flex-1 bg-brand-mute/60" />
                  <span className="mx-4 shrink-0 font-gothic-wide text-5xl font-bold leading-none tracking-[0.04em] text-brand-deep md:mx-5 md:text-6xl">
                    {pad(slide + 1)}
                  </span>
                  <span aria-hidden className="h-px flex-1 bg-brand-mute/60" />
                </div>

                <span className="w-10 shrink-0 font-gothic-wide text-base font-bold tracking-[0.12em] text-brand-mute md:w-11 md:text-lg">
                  {pad(total)}
                </span>
              </div>

              <button
                type="button"
                onClick={() => goTo(slide + 1)}
                disabled={total < 2}
                aria-label="Next slide"
                className="font-gothic-wide text-4xl font-bold leading-none text-brand-accent transition-opacity disabled:opacity-30 md:text-5xl"
              >
                ›
              </button>
            </div>
          </div>
        </div>
      )}
    </ProjectOverlayContext.Provider>
  );
}

"use client";

import { useEffect, useRef } from "react";

interface ProjectVideoProps {
  src: string;
  poster?: string;
  title: string;
  loop?: boolean;
  className?: string;
}

/**
 * Overlay stage video — muted autoplay with native controls.
 * Pauses when unmounted (slide change or overlay close).
 */
export function ProjectVideo({
  src,
  poster,
  title,
  loop = false,
  className = "",
}: ProjectVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    el.muted = true;
    // Ensure src is present (Strict Mode cleanup must not leave it blank)
    if (el.getAttribute("src") !== src) {
      el.src = src;
    }
    el.load();

    const tryPlay = () => {
      const play = el.play();
      if (play && typeof play.catch === "function") {
        play.catch(() => {
          /* autoplay can be blocked; user can use controls */
        });
      }
    };

    if (el.readyState >= 2) {
      tryPlay();
    } else {
      el.addEventListener("loadeddata", tryPlay, { once: true });
    }

    return () => {
      el.pause();
      el.removeEventListener("loadeddata", tryPlay);
      // Do not removeAttribute("src") — React won't re-apply an unchanged prop
    };
  }, [src]);

  return (
    // eslint-disable-next-line jsx-a11y/media-has-caption
    <video
      ref={ref}
      src={src}
      poster={poster}
      controls
      playsInline
      muted
      autoPlay
      loop={loop}
      preload="auto"
      className={`relative z-10 h-auto w-auto max-h-full max-w-full object-contain shadow-[0_18px_50px_rgba(5,5,20,0.28)] ${className}`}
      aria-label={title}
    />
  );
}

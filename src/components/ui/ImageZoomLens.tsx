"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { createPortal } from "react-dom";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface ImageZoomLensProps {
  src: string;
  /** Full-frame detail (e.g. line-art) revealed inside the loupe */
  detailSrc?: string;
  alt: string;
  className?: string;
  /** Extra classes on the img element */
  imageClassName?: string;
  /** Inline styles on the img element */
  imageStyle?: CSSProperties;
  /** Lens diameter in px */
  lensSize?: number;
  /** Magnification vs the on-screen poster size */
  zoom?: number;
}

/**
 * Circular loupe portaled to `document.body` so parent transforms
 * can't offset it. Poster fills the stage via h-full/w-full constraints
 * (same display size for every project).
 */
export function ImageZoomLens({
  src,
  detailSrc,
  alt,
  className = "",
  imageClassName = "",
  imageStyle,
  lensSize = 220,
  zoom = 3,
}: ImageZoomLensProps) {
  const imgRef = useRef<HTMLImageElement>(null);
  const reduced = usePrefersReducedMotion();
  const [mounted, setMounted] = useState(false);
  const [active, setActive] = useState(false);
  const [canHover, setCanHover] = useState(false);
  const [lens, setLens] = useState({
    x: 0,
    y: 0,
    bgW: 0,
    bgH: 0,
    bgX: 0,
    bgY: 0,
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const sync = () => setCanHover(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!detailSrc) return;
    const preload = new window.Image();
    preload.src = detailSrc;
  }, [detailSrc]);

  const enabled = canHover && !reduced && Boolean(detailSrc);

  const onMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!enabled) return;
      const img = imgRef.current;
      if (!img) return;

      const rect = img.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      if (x < 0 || y < 0 || x > rect.width || y > rect.height) {
        setActive(false);
        return;
      }

      const bgW = rect.width * zoom;
      const bgH = rect.height * zoom;

      setActive(true);
      setLens({
        x: e.clientX,
        y: e.clientY,
        bgW,
        bgH,
        bgX: -(x * zoom - lensSize / 2),
        bgY: -(y * zoom - lensSize / 2),
      });
    },
    [enabled, zoom, lensSize]
  );

  const loupe =
    mounted && enabled && active && detailSrc
      ? createPortal(
          <div
            aria-hidden
            className="pointer-events-none fixed z-[200] overflow-hidden rounded-full border-[2.5px] border-brand-light bg-brand-light shadow-[0_14px_44px_rgba(5,5,20,0.55)]"
            style={{
              width: lensSize,
              height: lensSize,
              left: lens.x,
              top: lens.y,
              transform: "translate(-50%, -50%)",
              backgroundImage: `url("${detailSrc}")`,
              backgroundRepeat: "no-repeat",
              backgroundSize: `${lens.bgW}px ${lens.bgH}px`,
              backgroundPosition: `${lens.bgX}px ${lens.bgY}px`,
            }}
          />,
          document.body
        )
      : null;

  return (
    <div
      className={`relative flex h-full w-full items-center justify-center ${
        enabled ? "cursor-none" : ""
      } ${className}`}
      onMouseMove={onMove}
      onMouseEnter={onMove}
      onMouseLeave={() => setActive(false)}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        className={`h-auto w-auto max-h-full object-contain shadow-[0_18px_50px_rgba(5,5,20,0.28)] ${
          imageClassName || (imageStyle ? "" : "max-w-full")
        }`}
        style={imageStyle}
        draggable={false}
      />
      {loupe}
    </div>
  );
}

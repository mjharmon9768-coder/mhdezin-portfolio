"use client";

import { useEffect, useRef } from "react";
import { NAV_LINKS, MOTION } from "@/lib/constants";
import { gsap, registerGsap } from "@/lib/gsap";

interface TopNavProps {
  booting?: boolean;
  visible?: boolean;
  activeId: string;
  onNavigate: (id: string) => void;
}

export function TopNav({
  booting = false,
  visible = true,
  activeId,
  onNavigate,
}: TopNavProps) {
  const underlineRef = useRef<HTMLSpanElement>(null);
  const linksRef = useRef<(HTMLButtonElement | null)[]>([]);
  const navRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    registerGsap();
    const header = headerRef.current;
    if (!header || booting) return;

    gsap.to(header, {
      autoAlpha: visible ? 1 : 0,
      y: visible ? 0 : -8,
      duration: 0.95,
      ease: MOTION.easeInOut,
      delay: visible ? 0.12 : 0,
      pointerEvents: visible ? "auto" : "none",
    });
  }, [visible, booting]);

  useEffect(() => {
    registerGsap();
    const active = linksRef.current.find((el) => el?.dataset.id === activeId);
    const underline = underlineRef.current;
    const nav = navRef.current;
    if (!active || !underline || !nav || !visible) return;

    const navBox = nav.getBoundingClientRect();
    const box = active.getBoundingClientRect();

    gsap.to(underline, {
      x: box.left - navBox.left,
      width: box.width,
      duration: MOTION.ui,
      ease: MOTION.ease,
    });
  }, [activeId, visible]);

  return (
    <header
      ref={headerRef}
      className={`fixed left-0 right-0 top-0 z-40 flex items-end justify-between px-6 pb-5 pt-6 md:px-10 md:pt-7 ${
        booting
          ? "pointer-events-none bg-transparent"
          : "bg-brand-light/80 backdrop-blur-sm"
      }`}
    >
      {/* Spacer matches fixed BrandLogo footprint */}
      <div className="w-[min(26vw,72px)] shrink-0" aria-hidden />

      <nav
        ref={navRef}
        aria-label="Primary"
        className={`absolute bottom-5 left-1/2 hidden -translate-x-1/2 items-end gap-8 md:flex md:gap-10 ${
          booting ? "opacity-0" : "opacity-100"
        }`}
      >
        <span
          ref={underlineRef}
          aria-hidden
          className="pointer-events-none absolute bottom-[-3px] left-0 h-[3px] w-0 bg-brand-accent will-change-transform"
        />
        {NAV_LINKS.map((link, i) => {
          const active = activeId === link.id;

          return (
            <button
              key={link.id}
              type="button"
              data-id={link.id}
              ref={(el) => {
                linksRef.current[i] = el;
              }}
              onClick={() => onNavigate(link.id)}
              tabIndex={booting || !visible ? -1 : 0}
              className={`font-gothic text-sm uppercase leading-none tracking-[0.18em] transition-[color,font-weight] duration-300 md:text-base ${
                active
                  ? "font-bold text-brand-deep"
                  : "font-normal text-brand-mute hover:text-brand-surface"
              }`}
            >
              {link.label}
            </button>
          );
        })}
      </nav>

      <div className="w-9 shrink-0" aria-hidden />
    </header>
  );
}

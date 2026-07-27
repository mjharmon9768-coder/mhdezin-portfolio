"use client";

import { useEffect, useRef } from "react";
import { NAV_LINKS, MOTION } from "@/lib/constants";
import { gsap, registerGsap } from "@/lib/gsap";

const NAV_DURATION = 0.95;
const NAV_EASE = MOTION.easeInOut;

interface SideNavProps {
  activeId: string;
  onNavigate: (id: string) => void;
  visible: boolean;
}

export function SideNav({ activeId, onNavigate, visible }: SideNavProps) {
  const railRef = useRef<HTMLElement>(null);

  useEffect(() => {
    registerGsap();
    const rail = railRef.current;
    if (!rail) return;

    gsap.to(rail, {
      x: visible ? 0 : "-100%",
      duration: NAV_DURATION,
      ease: NAV_EASE,
      delay: visible ? 0.08 : 0,
      pointerEvents: visible ? "auto" : "none",
    });
  }, [visible]);

  return (
    <aside
      ref={railRef}
      aria-hidden={!visible}
      className="fixed left-0 top-0 z-40 flex h-screen w-[7.5rem] -translate-x-full flex-col bg-brand-accent md:w-44"
    >
      {/* Top spacer — clears fixed BrandLogo */}
      <div className="h-[4.75rem] shrink-0 md:h-[5.5rem]" aria-hidden />

      <nav
        aria-label="Primary"
        className="flex w-full flex-1 flex-col items-end justify-center gap-7 pr-4 md:gap-9 md:pr-5"
      >
        {NAV_LINKS.map((link) => {
          const active = activeId === link.id;

          return (
            <button
              key={link.id}
              type="button"
              onClick={() => onNavigate(link.id)}
              tabIndex={visible ? 0 : -1}
              className={`text-right font-gothic-wide uppercase leading-none text-brand-light transition-[font-weight,opacity,font-size] duration-300 ${
                active
                  ? "text-sm font-bold tracking-[0.14em] opacity-100 md:text-base md:tracking-[0.18em]"
                  : "text-[11px] font-normal tracking-[0.12em] opacity-85 hover:opacity-100 md:text-sm md:tracking-[0.14em]"
              }`}
            >
              {link.label}
            </button>
          );
        })}
      </nav>
    </aside>
  );
}

interface HamburgerProps {
  menuOpen: boolean;
  onToggle: () => void;
  visible: boolean;
}

export function Hamburger({ menuOpen, onToggle, visible }: HamburgerProps) {
  if (!visible) return null;

  return (
    <button
      type="button"
      aria-label={menuOpen ? "Close menu" : "Open menu"}
      aria-expanded={menuOpen}
      onClick={onToggle}
      className="fixed right-5 top-5 z-50 flex h-10 w-10 items-center justify-center md:right-8 md:top-7"
    >
      <span className="sr-only">Menu</span>
      <span className="flex w-9 flex-col gap-[5px]">
        <span
          className={`h-[2.5px] w-full origin-center bg-brand-deep transition-transform duration-300 ${
            menuOpen ? "translate-y-[7.5px] rotate-45" : ""
          }`}
        />
        <span
          className={`h-[2.5px] w-full bg-brand-deep transition-opacity duration-300 ${
            menuOpen ? "opacity-0" : "opacity-100"
          }`}
        />
        <span
          className={`h-[2.5px] w-full origin-center bg-brand-deep transition-transform duration-300 ${
            menuOpen ? "-translate-y-[7.5px] -rotate-45" : ""
          }`}
        />
      </span>
    </button>
  );
}

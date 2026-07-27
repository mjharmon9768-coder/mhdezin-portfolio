"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { NAV_LINKS, MOTION } from "@/lib/constants";
import { gsap, registerGsap, ScrollTrigger } from "@/lib/gsap";
import { useLenis } from "@/components/providers/SmoothScroll";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const { scrollTo } = useLenis();
  const [activeId, setActiveId] = useState("home");

  useEffect(() => {
    registerGsap();
    const panel = panelRef.current;
    if (!panel) return;

    gsap.to(panel, {
      autoAlpha: open ? 1 : 0,
      duration: MOTION.ui,
      ease: MOTION.ease,
      pointerEvents: open ? "auto" : "none",
    });
  }, [open]);

  useEffect(() => {
    registerGsap();
    const triggers: ScrollTrigger[] = [];

    NAV_LINKS.forEach((link) => {
      const section = document.getElementById(link.id);
      if (!section) return;

      triggers.push(
        ScrollTrigger.create({
          trigger: section,
          start: "top center",
          end: "bottom center",
          onEnter: () => setActiveId(link.id),
          onEnterBack: () => setActiveId(link.id),
        })
      );
    });

    return () => triggers.forEach((t) => t.kill());
  }, []);

  const handleNav = useCallback(
    (id: string) => {
      onClose();
      // Allow menu close animation to start before scroll
      requestAnimationFrame(() => {
        scrollTo(`#${id}`);
        if (window.location.hash) {
          window.history.replaceState(null, "", window.location.pathname);
        }
      });
    },
    [onClose, scrollTo]
  );

  return (
    <div
      ref={panelRef}
      className="fixed inset-0 z-[60] flex flex-col bg-brand-light opacity-0"
      style={{ pointerEvents: "none" }}
      aria-hidden={!open}
    >
      <nav className="flex flex-1 flex-col items-center justify-center gap-8">
        {NAV_LINKS.map((link) => {
          const active = activeId === link.id;

          return (
            <button
              key={link.id}
              type="button"
              onClick={() => handleNav(link.id)}
              className={`font-gothic-tall text-4xl uppercase tracking-[0.12em] ${
                active ? "font-bold text-brand-deep" : "font-normal text-brand-mute"
              }`}
            >
              {link.label}
              {active && (
                <span className="mt-2 block h-[3px] w-full bg-brand-accent" />
              )}
            </button>
          );
        })}
      </nav>
    </div>
  );
}

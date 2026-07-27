"use client";

import { useCallback, useEffect, useState } from "react";
import { TopNav } from "@/components/nav/TopNav";
import { SideNav, Hamburger } from "@/components/nav/SideNav";
import { BrandLogo } from "@/components/nav/BrandLogo";
import { MobileMenu } from "@/components/nav/MobileMenu";
import { NAV_LINKS } from "@/lib/constants";
import { registerGsap, ScrollTrigger } from "@/lib/gsap";
import { useLenis } from "@/components/providers/SmoothScroll";

interface SiteNavProps {
  booting: boolean;
  menuOpen: boolean;
  onMenuToggle: () => void;
  onMenuClose: () => void;
}

export function SiteNav({
  booting,
  menuOpen,
  onMenuToggle,
  onMenuClose,
}: SiteNavProps) {
  const { scrollTo } = useLenis();
  const [activeId, setActiveId] = useState("home");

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

  const onNavigate = useCallback(
    (id: string) => {
      scrollTo(`#${id}`);
      // Don't leave section hashes in the URL — a refresh should open Home.
      // Intentional deep links (/#projects, /contact → /#contact) still work via HashScroll.
      if (window.location.hash) {
        window.history.replaceState(null, "", window.location.pathname);
      }
      onMenuClose();
    },
    [scrollTo, onMenuClose]
  );

  const mode = activeId === "home" ? "top" : "side";
  const showChrome = !booting;

  useEffect(() => {
    const root = document.documentElement;
    if (mode === "side" && showChrome) {
      root.classList.add("has-side-nav");
    } else {
      root.classList.remove("has-side-nav");
    }

    requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      root.classList.remove("has-side-nav");
    };
  }, [mode, showChrome]);

  return (
    <>
      <BrandLogo
        booting={booting}
        light={showChrome && mode === "side"}
        onNavigateHome={() => onNavigate("home")}
      />
      <TopNav
        booting={booting}
        visible={showChrome && mode === "top"}
        activeId={activeId}
        onNavigate={onNavigate}
      />
      <SideNav
        activeId={activeId}
        onNavigate={onNavigate}
        visible={showChrome && mode === "side"}
      />
      <Hamburger
        menuOpen={menuOpen}
        onToggle={onMenuToggle}
        visible={showChrome}
      />
      {showChrome && (
        <MobileMenu open={menuOpen} onClose={onMenuClose} />
      )}
    </>
  );
}

"use client";

import { useCallback, useEffect, useState } from "react";
import { LoadingScreen } from "@/components/loading/LoadingScreen";
import { SiteNav } from "@/components/nav/SiteNav";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { HashScroll } from "@/components/providers/HashScroll";
import {
  IntroProvider,
  useIntroReady,
} from "@/components/providers/IntroProvider";
import { LOADER_SESSION_KEY } from "@/lib/constants";

function AppShellInner({ children }: { children: React.ReactNode }) {
  const { markIntroReady } = useIntroReady();
  const [showLoader, setShowLoader] = useState(true);
  const [ready, setReady] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const seen = sessionStorage.getItem(LOADER_SESSION_KEY);
    if (seen === "true") {
      setShowLoader(false);
      markIntroReady();
    }
    setReady(true);
  }, [markIntroReady]);

  const handleLoaderComplete = useCallback(() => {
    setShowLoader(false);
    markIntroReady();
  }, [markIntroReady]);

  const toggleMenu = useCallback(() => {
    setMenuOpen((v) => !v);
  }, []);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
  }, []);

  if (!ready) {
    return <div className="min-h-screen bg-brand-deep" />;
  }

  return (
    <SmoothScroll>
      <HashScroll />
      <SiteNav
        booting={showLoader}
        menuOpen={menuOpen}
        onMenuToggle={toggleMenu}
        onMenuClose={closeMenu}
      />

      {showLoader && <LoadingScreen onComplete={handleLoaderComplete} />}

      <div className="site-content">{children}</div>
    </SmoothScroll>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <IntroProvider>
      <AppShellInner>{children}</AppShellInner>
    </IntroProvider>
  );
}

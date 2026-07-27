"use client";

import { useEffect } from "react";
import { useLenis } from "@/components/providers/SmoothScroll";

/** Scroll to hash target after load (e.g. /#about redirects), then clear the hash
 *  so a subsequent refresh opens Home instead of re-jumping to that section. */
export function HashScroll() {
  const { scrollTo } = useLenis();

  useEffect(() => {
    const hash = window.location.hash;
    if (!hash) return;

    const id = hash.slice(1);
    // Wait a beat for layout / loader
    const t = window.setTimeout(() => {
      scrollTo(`#${id}`);
      window.history.replaceState(null, "", window.location.pathname);
    }, 100);

    return () => window.clearTimeout(t);
  }, [scrollTo]);

  return null;
}

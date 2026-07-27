"use client";

import { LOGO_PATHS } from "@/lib/constants";

interface BrandLogoProps {
  booting: boolean;
  /** When true, show light mark (over orange rail) */
  light: boolean;
  onNavigateHome: () => void;
}

/** Fixed home-position logo — never moves; only color swaps with side rail */
export function BrandLogo({ booting, light, onNavigateHome }: BrandLogoProps) {
  return (
    <button
      type="button"
      aria-label="Scroll to home"
      data-nav-logo
      onClick={onNavigateHome}
      tabIndex={booting ? -1 : 0}
      className={`fixed left-6 top-6 z-50 shrink-0 md:left-10 md:top-7 ${
        booting ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <span className="relative block w-[min(26vw,72px)] leading-none">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={LOGO_PATHS.barDark}
          alt=""
          aria-hidden
          draggable={false}
          className={`block h-auto w-full transition-opacity duration-[950ms] ease-[cubic-bezier(0.65,0,0.35,1)] ${
            light ? "opacity-0" : "opacity-100"
          }`}
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={LOGO_PATHS.barLight}
          alt="dezin"
          draggable={false}
          className={`absolute inset-0 block h-auto w-full transition-opacity duration-[950ms] ease-[cubic-bezier(0.65,0,0.35,1)] ${
            light ? "opacity-100" : "opacity-0"
          }`}
        />
      </span>
    </button>
  );
}

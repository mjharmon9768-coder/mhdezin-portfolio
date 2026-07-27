"use client";

import { LOGO_PATHS } from "@/lib/constants";

type LogoVariant = "bar" | "primary" | "load";
type LogoColor = "light" | "dark" | "med";
type LogoSize = "hero" | "nav" | "bar";

interface LogoProps {
  variant?: LogoVariant;
  color?: LogoColor;
  size?: LogoSize;
  className?: string;
  imgRef?: React.Ref<HTMLImageElement>;
}

const ASSETS: Record<LogoVariant, Record<LogoColor, string>> = {
  bar: {
    light: LOGO_PATHS.barLight,
    dark: LOGO_PATHS.barDark,
    med: LOGO_PATHS.barMed,
  },
  primary: {
    light: LOGO_PATHS.primaryLight,
    dark: LOGO_PATHS.primaryDark,
    med: LOGO_PATHS.primaryDark,
  },
  load: {
    light: LOGO_PATHS.loadLight,
    dark: LOGO_PATHS.loadDark,
    med: LOGO_PATHS.loadMed,
  },
};

const SIZE_CLASS: Record<LogoSize, string> = {
  hero: "w-[min(72vw,374px)]",
  nav: "w-[min(26vw,72px)]",
  bar: "w-[min(40vw,160px)]",
};

export function Logo({
  variant = "bar",
  color = "dark",
  size = "nav",
  className = "",
  imgRef,
}: LogoProps) {
  const src = ASSETS[variant][color];

  return (
    <div className={`leading-none ${className}`}>
      <div className={`${SIZE_CLASS[size]} leading-none`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={imgRef}
          src={src}
          alt="dezin"
          className="block h-auto w-full"
          draggable={false}
        />
      </div>
    </div>
  );
}

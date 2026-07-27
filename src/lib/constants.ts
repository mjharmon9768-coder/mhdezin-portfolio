export const COLORS = {
  deep: "#050514",
  surface: "#40404A",
  light: "#DFE3E3",
  accent: "#FF7300",
  mute: "#BCBCC0",
} as const;

export const TYPEKIT_URL = "https://use.typekit.net/yxm4nxp.css";

export const TAGLINE = "VISUALLY SPEAKING";

export const NAV_LINKS = [
  { id: "home", href: "#home", label: "Home" },
  { id: "about", href: "#about", label: "About" },
  { id: "projects", href: "#projects", label: "Projects" },
  { id: "contact", href: "#contact", label: "Contact" },
] as const;

/** Motion timing (seconds) */
export const MOTION = {
  fast: 0.25,
  ui: 0.4,
  pageMin: 0.7,
  pageMax: 1.2,
  ease: "power4.out",
  easeInOut: "power3.inOut",
  /** Subtle overshoot for landing bounce */
  bounce: "back.out(0.6)",
} as const;

export const LOADER_SESSION_KEY = "mhdezin-loader-seen";

export const LOGO_PATHS = {
  barMed: "/images/logos/MHD_LOGOS_FAVICON-BAR%20LOGO_MED.svg",
  barLight: "/images/logos/MHD_LOGOS_FAVICON-BAR%20LOGO_LIGHT.svg",
  barDark: "/images/logos/MHD_LOGOS_FAVICON-BAR%20LOGO_DARK.svg",
  loadLight: "/images/logos/MHD_LOGOS_LOAD%20SCREEN%20LOGO_LIGHT.svg",
  loadMed: "/images/logos/MHD_LOGOS_LOAD%20SCREEN%20LOGO_MED.svg",
  loadDark: "/images/logos/MHD_LOGOS_LOAD%20SCREEN%20LOGO_DARK.svg",
  primaryLight: "/images/logos/MHD_LOGOS_PRIMARY%20LOGO_LIGHT.svg",
  primaryDark: "/images/logos/MHD_LOGOS_PRIMARY%20LOGO_MED-08.svg",
} as const;

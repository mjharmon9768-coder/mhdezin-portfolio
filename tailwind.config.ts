import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          deep: "#050514",
          surface: "#40404A",
          light: "#DFE3E3",
          accent: "#FF7300",
          mute: "#BCBCC0",
        },
      },
      fontFamily: {
        gothic: [
          "field-gothic-xcondensed",
          "field-gothic-xxcondensed",
          "field-gothic-xxxcondensed",
          "sans-serif",
        ],
        "gothic-tall": [
          "field-gothic-xxxcondensed",
          "field-gothic-xxcondensed",
          "sans-serif",
        ],
        /** Field Gothic No.27 XXCond XXBold — closest kit match: XX Condensed */
        "gothic-hero": [
          "field-gothic-xxcondensed",
          "field-gothic-xxxcondensed",
          "sans-serif",
        ],
        "gothic-wide": ["field-gothic-xcondensed", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      letterSpacing: {
        brand: "0.35em",
        /** Tight massed caps — still readable */
        hero: "-0.02em",
      },
      fontSize: {
        hero: [
          "clamp(4rem, 23.54vw, 452px)",
          { lineHeight: "0.9", letterSpacing: "-0.02em" },
        ],
      },
      fontWeight: {
        /** Typekit Field Gothic Condensed faces top out at 700 */
        xxbold: "700",
      },
    },
  },
  plugins: [],
};

export default config;

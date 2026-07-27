import type { Metadata } from "next";
import { Source_Sans_3 } from "next/font/google";
import { TYPEKIT_URL } from "@/lib/constants";
import { AppShell } from "@/components/providers/AppShell";
import "./globals.css";

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "dezin — Visually Speaking",
  description:
    "Portfolio of Michael Harmon / dezin — visual design, brand identity, and digital craft.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={sourceSans.variable}>
      <head>
        <link rel="stylesheet" href={TYPEKIT_URL} />
        <link
          rel="preload"
          href="/images/logos/MHD_LOGOS_FAVICON-BAR%20LOGO_MED.svg"
          as="image"
          type="image/svg+xml"
        />
        <link
          rel="preload"
          href="/images/logos/MHD_LOGOS_FAVICON-BAR%20LOGO_LIGHT.svg"
          as="image"
          type="image/svg+xml"
        />
      </head>
      <body className="font-gothic antialiased">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}

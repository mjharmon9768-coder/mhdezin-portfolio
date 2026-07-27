"use client";

import { HomeContent } from "@/components/home/HomeContent";
import { AboutContent } from "@/components/about/AboutContent";
import { ProjectsContent } from "@/components/projects/ProjectsContent";
import { ContactContent } from "@/components/contact/ContactContent";
import { ProjectOverlayProvider } from "@/components/projects/ProjectOverlay";

/** Single-page scroller — all sections stacked */
export function PortfolioPage() {
  return (
    <ProjectOverlayProvider>
      <div className="bg-brand-light text-brand-deep">
        <HomeContent />
        <AboutContent />
        <ProjectsContent />
        <ContactContent />
      </div>
    </ProjectOverlayProvider>
  );
}

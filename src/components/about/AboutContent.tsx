"use client";

import { useEffect, useRef } from "react";
import { gsap, registerGsap } from "@/lib/gsap";
import { MOTION } from "@/lib/constants";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const HERO_IMG = "/images/background%20heros/SKETCH_DARK_CROP.png";

export function AboutContent() {
  const rootRef = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();

  // Hide off-stage until entrance plays
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    registerGsap();

    const fromLeft = root.querySelectorAll<HTMLElement>("[data-enter-left]");
    const fromUp = root.querySelectorAll<HTMLElement>("[data-enter-up]");
    const fromRight = root.querySelectorAll<HTMLElement>("[data-enter-right]");

    if (reduced) {
      gsap.set([...fromLeft, ...fromUp, ...fromRight], {
        opacity: 1,
        x: 0,
        y: 0,
      });
      return;
    }

    gsap.set(fromLeft, { x: "-28vw", opacity: 0 });
    gsap.set(fromUp, { y: "22vh", opacity: 0 });
    gsap.set(fromRight, { x: "22vw", opacity: 0 });
  }, [reduced]);

  useEffect(() => {
    if (reduced) return;
    registerGsap();
    const root = rootRef.current;
    if (!root) return;

    const fromLeft = root.querySelectorAll<HTMLElement>("[data-enter-left]");
    const fromUp = root.querySelectorAll<HTMLElement>("[data-enter-up]");
    const fromRight = root.querySelectorAll<HTMLElement>("[data-enter-right]");

    const ctx = gsap.context(() => {
      // Soft hero wash — scrubbed, independent of bounce entrances
      gsap.fromTo(
        "[data-about-hero]",
        { opacity: 0, yPercent: 6 },
        {
          opacity: 0.45,
          yPercent: 0,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top bottom",
            end: "top 25%",
            scrub: true,
          },
        }
      );

      // Light depth on HELLO block while scrolling through About
      gsap.to("[data-hello]", {
        yPercent: -10,
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      // Entrance + reverse on scroll-up — same bounce, bidirectional
      const tl = gsap.timeline({
        defaults: { ease: MOTION.bounce },
        scrollTrigger: {
          trigger: root,
          start: "top 45%",
          end: "bottom 20%",
          toggleActions: "play reverse play reverse",
        },
      });

      // HELLO → I'm Michael → stroke → role — from behind orange rail
      tl.fromTo(
        fromLeft,
        { x: "-28vw", opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1.3,
          stagger: 0.18,
        }
      );

      // Bio rises from below
      tl.fromTo(
        fromUp,
        { y: "22vh", opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2 },
        "-=0.55"
      );

      // Quote from the right
      tl.fromTo(
        fromRight,
        { x: "22vw", opacity: 0 },
        { x: 0, opacity: 1, duration: 1.15 },
        "-=0.6"
      );
    }, root);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      id="about"
      ref={rootRef}
      className="relative min-h-screen scroll-mt-8 overflow-hidden bg-brand-light text-brand-deep"
    >
      {/* Soft-edged hero — fades on scroll */}
      <div
        data-about-hero
        className="pointer-events-none absolute inset-x-0 top-[8%] bottom-[18%] opacity-0 will-change-transform"
        style={{
          backgroundImage: `url('${HERO_IMG}')`,
          backgroundSize: "cover",
          backgroundPosition: "center 28%",
          filter: "brightness(1.55) contrast(0.88) saturate(0.85)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, black 14%, black 78%, transparent 100%)",
          maskImage:
            "linear-gradient(to bottom, transparent 0%, black 14%, black 78%, transparent 100%)",
        }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-brand-light/70"
        aria-hidden
      />

      <div className="relative z-10 flex min-h-screen flex-col py-24 md:py-28">
        {/* HELLO + intro — intro locked to the O’s right edge */}
        <div
          data-hello
          className="relative ml-[2%] mt-[4vh] w-fit max-w-[96%] will-change-transform md:ml-[4%]"
        >
          <p
            data-enter-left
            aria-hidden
            className="select-none font-gothic-wide text-[clamp(7rem,34vw,520px)] font-xxbold uppercase leading-[0.82] tracking-[-0.03em] text-brand-mute/70 will-change-transform"
          >
            HELLO
          </p>

          <div className="absolute bottom-[30%] right-0 z-10 flex translate-y-1/2 flex-col items-end gap-4 md:flex-row md:items-center md:gap-7">
            <h2
              data-enter-left
              className="whitespace-nowrap text-right font-gothic-tall text-5xl font-bold leading-none tracking-[0.04em] text-brand-deep will-change-transform md:text-7xl lg:text-[5.5rem]"
            >
              I&apos;m Michael
            </h2>

            <span
              data-enter-left
              aria-hidden
              className="hidden h-[0.92cap] w-[3px] shrink-0 self-center bg-brand-accent text-5xl will-change-transform md:block md:text-7xl lg:text-[5.5rem]"
            />

            <div
              data-enter-left
              className="flex h-[0.92cap] flex-col justify-between self-center text-right text-5xl font-gothic font-bold uppercase leading-none tracking-[0.18em] text-brand-surface will-change-transform md:text-left md:text-7xl lg:text-[5.5rem]"
            >
              <span className="text-[0.28em] tracking-[0.18em]">
                Visual Designer
              </span>
              <span className="text-[0.28em] tracking-[0.18em]">
                08.1992 — Pres.
              </span>
            </div>
          </div>
        </div>

        <div
          data-enter-up
          className="mt-[clamp(0.5rem,2vh,1.5rem)] flex max-w-2xl gap-5 pl-[2%] will-change-transform md:mt-4 md:max-w-3xl md:gap-6 md:pl-[4%] lg:max-w-4xl"
        >
          <span
            aria-hidden
            className="w-[3px] shrink-0 self-stretch bg-brand-accent"
          />
          <div className="font-body space-y-5 text-base leading-relaxed text-brand-surface md:text-lg md:leading-[1.65]">
            <p>
              Design has taught me that great ideas are only half the job. The
              other half is execution—making sure every detail holds up in the
              real world. That&apos;s been the foundation of my career for more
              than 25 years, from leading environmental branding and fleet
              identity programs to directing brand execution for Chip Ganassi
              Racing, where every project demands precision, collaboration, and
              an unwavering commitment to quality.
            </p>
            <p>
              I enjoy creating work that is both thoughtful and enduring,
              balancing creative exploration with a deep understanding of
              production and implementation. Whether developing a brand
              identity, designing merchandise, or extending a visual system
              across physical and digital environments, I believe the strongest
              work is built on clarity, craftsmanship, and purpose.
            </p>
            <p>
              My inspiration comes from automotive culture, architecture, music,
              and the details most people overlook. Those influences shape how I
              approach every project—with curiosity, intention, and the belief
              that great design should feel as effortless as it is intentional.
            </p>
          </div>
        </div>

        <blockquote
          data-enter-right
          className="mt-6 max-w-xl self-end pr-[2%] text-right font-gothic text-xl font-bold leading-snug tracking-[0.02em] text-brand-deep will-change-transform md:mt-8 md:max-w-2xl md:pr-[4%] md:text-2xl lg:text-3xl"
        >
          &ldquo;Design isn&apos;t decoration — it&apos;s communication&hellip;
          when done right, it speaks louder than words.&rdquo;
        </blockquote>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, registerGsap } from "@/lib/gsap";
import { MOTION } from "@/lib/constants";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export function ContactContent() {
  const rootRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const blockRef = useRef<HTMLHeadingElement>(null);
  const [hovered, setHovered] = useState(false);
  const reduced = usePrefersReducedMotion();

  // Scale the composition to fill the stage while keeping relative layout
  useEffect(() => {
    const stage = stageRef.current;
    const block = blockRef.current;
    if (!stage || !block) return;

    const fit = () => {
      block.style.transform = "scale(1)";
      const styles = getComputedStyle(stage);
      const padL = parseFloat(styles.paddingLeft) || 0;
      const padR = parseFloat(styles.paddingRight) || 0;
      const availW = Math.max(stage.clientWidth - padL - padR, 1);
      const availH = Math.max(stage.clientHeight - 16, 1);
      const w = block.scrollWidth;
      const h = block.scrollHeight;
      const scale = Math.min(availW / w, availH / h) * 0.92;
      block.style.transform = `scale(${scale})`;
    };

    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(stage);
    window.addEventListener("resize", fit);
    // fonts can shift metrics after load
    document.fonts?.ready?.then(fit).catch(() => {});

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", fit);
    };
  }, []);

  // Set off-stage starting positions before entrance
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    registerGsap();

    const line1 = root.querySelector("[data-line-1]");
    const line2 = root.querySelector("[data-line-2]");
    const btn = root.querySelector("[data-btn-slide]");

    if (reduced) {
      gsap.set([line1, line2, btn], { opacity: 1, x: 0, y: 0, xPercent: 0, yPercent: 0 });
      return;
    }

    gsap.set(line1, { x: "-45vw", opacity: 0 });
    gsap.set(line2, { yPercent: -100, opacity: 0 });
    gsap.set(btn, { xPercent: 115, opacity: 0 });
  }, [reduced]);

  useEffect(() => {
    if (reduced) return;
    registerGsap();
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: MOTION.bounce },
        scrollTrigger: {
          trigger: root,
          start: "top 55%",
          end: "bottom 20%",
          toggleActions: "play reverse play reverse",
        },
      });

      // WHAT CAN I DO — rolls in from behind the orange side rail
      tl.fromTo(
        "[data-line-1]",
        { x: "-45vw", opacity: 0 },
        { x: 0, opacity: 1, duration: 1.15 }
      );

      // FOR YOU? — rolls down from behind the line above
      tl.fromTo(
        "[data-line-2]",
        { yPercent: -100, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.95 },
        "-=0.4"
      );

      // Button — rolls left out from behind FOR YOU?
      tl.fromTo(
        "[data-btn-slide]",
        { xPercent: 115, opacity: 0 },
        { xPercent: 0, opacity: 1, duration: 0.85, ease: MOTION.ease },
        "-=0.35"
      );

      // Unclip once the roll-down is done so the ? can swell freely
      tl.set("[data-line-2-mask]", { overflow: "visible" });

      // ? — wiggle + swell, then settle back
      tl.to(
        "[data-q]",
        {
          keyframes: [
            { rotate: -14, scale: 1.35, duration: 0.2, ease: "power2.out" },
            { rotate: 12, duration: 0.16, ease: "power1.inOut" },
            { rotate: -9, duration: 0.15, ease: "power1.inOut" },
            { rotate: 6, duration: 0.13, ease: "power1.inOut" },
            { rotate: 0, scale: 1, duration: 0.4, ease: "back.out(2.5)" },
          ],
        },
        "-=0.15"
      );
    }, root);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      id="contact"
      ref={rootRef}
      className="relative flex min-h-screen scroll-mt-24 items-center bg-brand-light text-brand-deep"
    >
      <div className="h-[100dvh] w-full pl-[7.5rem] md:pl-44">
        <div
          ref={stageRef}
          className="relative flex h-full w-full items-center justify-end overflow-hidden pr-6 md:pr-10 lg:pr-14"
        >
          <h1
            ref={blockRef}
            className="origin-right text-right font-gothic-wide text-[120px] font-xxbold uppercase leading-[0.82] tracking-[-0.03em] text-brand-mute/70 will-change-transform md:text-[160px]"
          >
            <span data-line-1 className="block whitespace-nowrap will-change-transform">
              WHAT CAN I DO
            </span>

            {/* Mask — clips FOR YOU? as it rolls down from behind line one */}
            <span data-line-2-mask className="block overflow-hidden">
              <span
                data-line-2
                className="flex items-center justify-end gap-[0.28em] whitespace-nowrap will-change-transform"
              >
                {/* Mask — clips button as it rolls out from behind FOR YOU? */}
                <span className="flex shrink-0 items-center overflow-hidden leading-none">
                  <span data-btn-slide className="flex items-center will-change-transform">
                    <a
                      data-contact-btn
                      href="mailto:mjharmon9768@gmail.com"
                      onMouseEnter={() => setHovered(true)}
                      onMouseLeave={() => setHovered(false)}
                      onFocus={() => setHovered(true)}
                      onBlur={() => setHovered(false)}
                      className={`relative inline-flex min-w-[2.05em] shrink-0 items-center justify-center overflow-hidden bg-brand-deep px-[0.42em] py-[0.22em] font-gothic text-[0.145em] font-bold uppercase leading-none tracking-[0.28em] transition-[color,transform] duration-300 ease-out hover:-translate-y-0.5 ${
                        hovered ? "text-brand-deep" : "text-brand-light"
                      }`}
                    >
                      {/* Orange swipe — slides in from the left on hover */}
                      <span
                        aria-hidden
                        className={`absolute inset-0 bg-brand-accent transition-transform duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          hovered ? "translate-x-0" : "-translate-x-full"
                        }`}
                      />
                      <span className="relative z-10">
                        {hovered ? "LETS TALK!" : "CONTACT"}
                      </span>
                    </a>
                  </span>
                </span>

                <span>
                  FOR YOU
                  <span data-q className="inline-block text-brand-accent will-change-transform">
                    ?
                  </span>
                </span>
              </span>
            </span>
          </h1>
        </div>
      </div>
    </section>
  );
}

"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect } from "react";

gsap.registerPlugin(ScrollTrigger);

export function MotionOrchestrator() {
  useEffect(() => {
    const stage = document.querySelector<HTMLElement>("[data-observatory-stage]");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let context: gsap.Context | null = null;

    const reset = () => {
      context?.revert();
      context = null;
      gsap.set("[data-reveal]", { clearProps: "all" });
      document.documentElement.style.removeProperty("--scroll-progress");
    };

    const configure = () => {
      reset();
      const effectsEnabled = stage?.dataset.effectsState === "enabled";
      if (reducedMotion.matches || !effectsEnabled) return;

      context = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
          gsap.fromTo(
            element,
            { autoAlpha: 0, y: 28 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.85,
              ease: "power3.out",
              scrollTrigger: {
                trigger: element,
                start: "top 88%",
                once: true,
              },
            },
          );
        });

        ScrollTrigger.create({
          start: 0,
          end: "max",
          onUpdate: (self) => {
            document.documentElement.style.setProperty("--scroll-progress", self.progress.toFixed(4));
          },
        });
      });
      ScrollTrigger.refresh();
    };

    const observer = stage ? new MutationObserver(configure) : null;
    if (stage) observer?.observe(stage, { attributes: true, attributeFilter: ["data-effects-state"] });
    reducedMotion.addEventListener("change", configure);
    const frame = window.requestAnimationFrame(configure);

    return () => {
      window.cancelAnimationFrame(frame);
      observer?.disconnect();
      reducedMotion.removeEventListener("change", configure);
      reset();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return null;
}

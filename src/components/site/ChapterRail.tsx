"use client";

import { useEffect, useState } from "react";

const chapters = [
  ["hero", "Origin"],
  ["impact", "Impact"],
  ["experience", "Journey"],
  ["work", "Systems"],
  ["contact", "Signal"],
] as const;

export function ChapterRail() {
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const sections = chapters
      .map(([id]) => document.querySelector<HTMLElement>(`[data-scene="${id}"]`))
      .filter((section): section is HTMLElement => Boolean(section));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        const scene = visible?.target.getAttribute("data-scene");
        if (scene) setActive(scene);
      },
      { rootMargin: "-35% 0px -45%", threshold: [0, 0.15, 0.4, 0.7] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="chapter-rail" aria-label="Page chapters">
      <span className="chapter-rail-line" aria-hidden="true" />
      {chapters.map(([id, label], index) => (
        <a
          key={id}
          href={id === "hero" ? "#main-content" : `#${id}`}
          className={active === id ? "is-active" : undefined}
          aria-current={active === id ? "location" : undefined}
        >
          <span>{String(index + 1).padStart(2, "0")}</span>
          <strong>{label}</strong>
        </a>
      ))}
    </nav>
  );
}

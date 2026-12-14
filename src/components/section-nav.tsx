"use client";

import { useEffect, useState } from "react";
import type { SectionId } from "@/data/portfolio";

type NavItem = { id: SectionId; label: string };

export function SectionNav({ items }: { items: readonly NavItem[] }) {
  const [active, setActive] = useState<SectionId>("about");

  useEffect(() => {
    const targets = items.map(({ id }) => document.getElementById(id));
    let frame = 0;

    function updateActive() {
      frame = 0;
      const readingLine = window.innerHeight * 0.29;
      let activeIndex = 0;

      for (const [index, target] of targets.entries()) {
        if (target && target.getBoundingClientRect().top <= readingLine) {
          activeIndex = index;
        }
      }

      const { scrollHeight } = document.documentElement;
      const atBottom = window.scrollY > 0 && window.scrollY + window.innerHeight >= scrollHeight - 3;
      setActive(items[atBottom ? items.length - 1 : activeIndex].id);
    }

    function scheduleUpdate() {
      if (!frame) frame = window.requestAnimationFrame(updateActive);
    }

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    scheduleUpdate();

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.cancelAnimationFrame(frame);
    };
  }, [items]);

  return (
    <nav aria-label="Portfolio sections" className="portfolio-nav">
      <ul>
        {items.map(({ id, label }) => (
          <li key={id}>
            <a href={`#${id}`} aria-current={active === id ? "location" : undefined}>
              <span className="nav-mark" aria-hidden="true" />
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

"use client";

import { useEffect, useRef } from "react";

export function Spotlight() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const spotlight = ref.current;
    if (!spotlight) return;

    const preference = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");

    function move(event: PointerEvent) {
      if (!spotlight || !preference.matches || event.pointerType !== "mouse") return;
      spotlight.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
      spotlight.dataset.visible = "true";
    }

    function hide() {
      if (spotlight) delete spotlight.dataset.visible;
    }

    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", hide);
    window.addEventListener("blur", hide);
    preference.addEventListener("change", hide);

    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", hide);
      window.removeEventListener("blur", hide);
      preference.removeEventListener("change", hide);
    };
  }, []);

  return <div ref={ref} aria-hidden="true" className="spotlight" />;
}

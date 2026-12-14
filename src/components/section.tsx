import type { ReactNode } from "react";
import type { SectionId } from "@/data/portfolio";

export function Section({ id, label, children }: { id: SectionId; label: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} tabIndex={-1} className="portfolio-section">
      <h2 id={`${id}-heading`} className="section-label">
        {label}
      </h2>
      {children}
    </section>
  );
}

import type { ReactNode } from "react";
import { sectionLabels, type SectionId } from "@/data/portfolio";

export function Section({ id, children }: { id: SectionId; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} tabIndex={-1} className="portfolio-section">
      <h2 id={`${id}-heading`} className="section-label">
        {sectionLabels[id]}
      </h2>
      {children}
    </section>
  );
}

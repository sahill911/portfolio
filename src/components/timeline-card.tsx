import type { LucideIcon } from "lucide-react";
import type { TimelineEntry } from "@/data/portfolio";

export function TimelineCard({ entry, icon: Icon }: { entry: TimelineEntry; icon: LucideIcon }) {
  return (
    <article className="entry-card">
      <Icon size={21} className="entry-icon" aria-hidden="true" />
      <div>
        <h3 className="card-title">{entry.title}</h3>
        <p className="entry-meta">{entry.organization} · {entry.period}</p>
        {entry.highlights.length === 1 ? (
          <p className="mt-2 text-muted">{entry.highlights[0]}</p>
        ) : (
          <ul className="mt-2 list-disc space-y-1 ps-4 text-sm leading-relaxed text-muted">
            {entry.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
          </ul>
        )}
      </div>
    </article>
  );
}

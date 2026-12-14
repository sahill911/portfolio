import type { LucideIcon } from "lucide-react";
import type { TimelineEntry } from "@/data/portfolio";

type TimelineCardProps = {
  entry: TimelineEntry;
  icon: LucideIcon;
  placeholderLabel: string;
};

export function TimelineCard({ entry, icon: Icon, placeholderLabel }: TimelineCardProps) {
  return (
    <article className="entry-card">
      <Icon size={21} className="entry-icon" aria-hidden="true" />
      <div>
        {entry.isPlaceholder && <p className="entry-caption">{placeholderLabel}</p>}
        <h3 className="card-title">{entry.title}</h3>
        <p className="entry-meta">{entry.organization} · {entry.period}</p>
        <p className="mt-2 text-muted">{entry.description}</p>
      </div>
    </article>
  );
}

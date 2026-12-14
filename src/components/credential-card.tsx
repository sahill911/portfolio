import { ArrowUpRight } from "lucide-react";
import type { CredentialGroup } from "@/data/portfolio";
import { LinkSlot } from "./link-slot";

export function CredentialCard({ group }: { group: CredentialGroup }) {
  return (
    <div className="skill-group">
      <h3 className="mb-2 font-semibold">{group.title}</h3>
      <ul className="divide-y divide-line">
        {group.entries.map((entry) => (
          <li key={entry.title} className="py-2">
            <LinkSlot href={entry.url}>
              {entry.title} <ArrowUpRight size={15} className="shrink-0" aria-hidden="true" />
            </LinkSlot>
            {entry.description && <p className="mt-1 text-sm leading-relaxed text-muted">{entry.description}</p>}
          </li>
        ))}
      </ul>
    </div>
  );
}

import { ArrowUpRight, CodeXml, FileText } from "lucide-react";
import { portfolio, sections } from "@/data/portfolio";
import { LinkSlot } from "./link-slot";
import { SectionNav } from "./section-nav";

export function Sidebar() {
  const { name, role, links } = portfolio;

  return (
    <header className="sidebar">
      <div className="profile">
        <span className="profile-mark" aria-hidden="true"><CodeXml size={24} /></span>
        <h1>{name}</h1>
        <p className="profile-role">{role}</p>
      </div>
      <SectionNav items={sections} />
      <div className="sidebar-links">
        <LinkSlot href={links.resume} className="resume-link">
          <FileText size={17} aria-hidden="true" /> Résumé <ArrowUpRight size={15} aria-hidden="true" />
        </LinkSlot>
        <ul className="flex flex-wrap gap-x-5 gap-y-2" aria-label="Social profiles">
          <li><LinkSlot href={links.github}>GitHub <ArrowUpRight size={14} aria-hidden="true" /></LinkSlot></li>
          <li><LinkSlot href={links.linkedin}>LinkedIn <ArrowUpRight size={14} aria-hidden="true" /></LinkSlot></li>
        </ul>
        {(!links.github || !links.linkedin || !links.resume) && <p className="text-xs text-muted">Some profile links are pending.</p>}
      </div>
    </header>
  );
}

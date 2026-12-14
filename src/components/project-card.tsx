import Image from "next/image";
import { ArrowUpRight, ChevronDown, CodeXml } from "lucide-react";
import type { Project } from "@/data/portfolio";
import { LinkSlot } from "./link-slot";
import { TechList } from "./tech-list";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card" aria-labelledby={`project-${project.id}`}>
      <div className="project-body">
        <div className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-2">
          <h3 id={`project-${project.id}`} className="card-title">{project.title}</h3>
          {project.isConcept && <span className="concept-tag">Concept</span>}
        </div>
        <p className="mb-4 text-muted">{project.summary}</p>
        <TechList items={project.stack} />
      </div>
      {project.image && (
        <Image
          src={project.image.src}
          alt={project.image.alt}
          width={960}
          height={480}
          sizes="(min-width: 80rem) 658px, (min-width: 64rem) 56vw, (min-width: 48rem) 640px, 92vw"
          className="project-image"
        />
      )}
      {(project.githubUrl || project.demoUrl || project.caseStudy) && (
        <div className="project-footer">
          {(project.githubUrl || project.demoUrl) && (
            <ul className="flex flex-wrap gap-x-5 gap-y-2" aria-label={`${project.title} links`}>
              {project.githubUrl && (
                <li><LinkSlot href={project.githubUrl}><CodeXml size={16} aria-hidden="true" /> GitHub</LinkSlot></li>
              )}
              {project.demoUrl && (
                <li><LinkSlot href={project.demoUrl}>Live demo <ArrowUpRight size={16} aria-hidden="true" /></LinkSlot></li>
              )}
            </ul>
          )}
          {project.caseStudy && (
            <details className="case-study">
              <summary>
                {project.isConcept ? "Case study outline" : "Case study"}
                <ChevronDown size={16} className="case-chevron" aria-hidden="true" />
              </summary>
              <dl className="mt-3 grid gap-3 text-sm">
                <div><dt>Problem</dt><dd>{project.caseStudy.problem}</dd></div>
                <div><dt>Approach</dt><dd>{project.caseStudy.approach}</dd></div>
                <div><dt>{project.isConcept ? "What to document" : "Outcome"}</dt><dd>{project.caseStudy.outcome}</dd></div>
              </dl>
            </details>
          )}
        </div>
      )}
    </article>
  );
}

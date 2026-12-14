import { ArrowUp, ArrowUpRight, BriefcaseBusiness, GraduationCap, Mail } from "lucide-react";
import { LinkSlot } from "@/components/link-slot";
import { ProjectCard } from "@/components/project-card";
import { Section } from "@/components/section";
import { Sidebar } from "@/components/sidebar";
import { Spotlight } from "@/components/spotlight";
import { TimelineCard } from "@/components/timeline-card";
import { TechList } from "@/components/tech-list";
import { portfolio, sections } from "@/data/portfolio";

export default function HomePage() {
  const { about, projects, experience, skills, education, contact, links } = portfolio;

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Spotlight />
      <div className="portfolio-layout" id="top">
        <Sidebar />
        <main id="main-content" tabIndex={-1} className="main-content">
          <Section {...sections[0]}>
            <p className="section-display">{about.heading}</p>
            <div className="bio space-y-4">
              {about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </Section>

          <Section {...sections[1]}>
            <p className="section-display">Featured projects</p>
            {projects.some((project) => project.isConcept) && (
              <p className="section-intro">Concept entries include interface mockups and case study outlines. Repository and demo links will appear when available.</p>
            )}
            <div className="grid gap-5">
              {projects.map((project) => <ProjectCard key={project.id} project={project} />)}
            </div>
          </Section>

          <Section {...sections[2]}>
            <div className="grid gap-3">
              {experience.map((entry) => (
                <TimelineCard
                  key={`${entry.title}-${entry.organization}-${entry.period}`}
                  entry={entry}
                  icon={BriefcaseBusiness}
                  placeholderLabel="Experience placeholder"
                />
              ))}
            </div>
          </Section>

          <Section {...sections[3]}>
            {skills.isPlaceholder && <p className="section-intro">Example skills. Replace these with tools and technologies you can discuss.</p>}
            <div className="skills-grid">
              {skills.groups.map((group) => (
                <div className="skill-group" key={group.category}>
                  <h3 className="mb-3 text-sm font-semibold">{group.category}</h3>
                  <TechList items={group.items} />
                </div>
              ))}
            </div>
          </Section>

          <Section {...sections[4]}>
            <div className="grid gap-3">
              {education.map((entry) => (
                <TimelineCard
                  key={`${entry.title}-${entry.organization}-${entry.period}`}
                  entry={entry}
                  icon={GraduationCap}
                  placeholderLabel="Education placeholder"
                />
              ))}
            </div>
          </Section>

          <Section {...sections[5]}>
            <div className="contact-panel">
              <p className="section-display">{contact.heading}</p>
              <p className="section-intro">{contact.description}</p>
              <div className="flex flex-wrap gap-x-5 gap-y-2">
                <LinkSlot href={links.email ? `mailto:${links.email}` : null}>
                  <Mail size={17} aria-hidden="true" /> Email
                </LinkSlot>
                <LinkSlot href={links.linkedin}>LinkedIn <ArrowUpRight size={15} aria-hidden="true" /></LinkSlot>
              </div>
              {(!links.email || !links.linkedin) && <p className="mt-2 text-xs text-muted">Contact details are pending.</p>}
            </div>
          </Section>

          <footer className="site-footer">
            <span>{portfolio.name}</span>
            <a href="#top" className="link-slot">Back to top <ArrowUp size={14} aria-hidden="true" /></a>
          </footer>
        </main>
      </div>
    </>
  );
}

import { ArrowUp, ArrowUpRight, BriefcaseBusiness, GraduationCap, Mail, MapPin, Phone } from "lucide-react";
import { CredentialCard } from "@/components/credential-card";
import { LinkSlot } from "@/components/link-slot";
import { ProjectCard } from "@/components/project-card";
import { Section } from "@/components/section";
import { Sidebar } from "@/components/sidebar";
import { Spotlight } from "@/components/spotlight";
import { TimelineCard } from "@/components/timeline-card";
import { TechList } from "@/components/tech-list";
import { portfolio } from "@/data/portfolio";

export default function HomePage() {
  const { about, projects, projectsIntro, experience, skills, education, credentials, contact, links } = portfolio;
  const phoneHref = `tel:${links.phone.replace(/\s/g, "")}`;

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Spotlight />
      <div className="portfolio-layout" id="top">
        <Sidebar />
        <main id="main-content" tabIndex={-1} className="main-content">
          <Section id="about">
            <p className="section-display">{about.heading}</p>
            <div className="bio space-y-4">
              {about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </Section>

          <Section id="projects">
            {projects.length ? (
              <>
                <p className="section-display">Featured projects</p>
                <div className="grid gap-5">
                  {projects.map((project) => <ProjectCard key={project.id} project={project} />)}
                </div>
              </>
            ) : (
              <div className="skill-group">
                <h3 className="card-title">Work in progress</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{projectsIntro}</p>
              </div>
            )}
          </Section>

          <Section id="experience">
            <div className="grid gap-3">
              {experience.map((entry) => (
                <TimelineCard
                  key={`${entry.title}-${entry.organization}-${entry.period}`}
                  entry={entry}
                  icon={BriefcaseBusiness}
                />
              ))}
            </div>
          </Section>

          <Section id="skills">
            <div className="skills-grid">
              {skills.map((group) => (
                <div className="skill-group" key={group.category}>
                  <h3 className="mb-3 text-sm font-semibold">{group.category}</h3>
                  <TechList items={group.items} />
                </div>
              ))}
            </div>
          </Section>

          <Section id="education">
            <div className="grid gap-3">
              {education.map((entry) => (
                <TimelineCard
                  key={`${entry.title}-${entry.organization}-${entry.period}`}
                  entry={entry}
                  icon={GraduationCap}
                />
              ))}
            </div>
          </Section>

          <Section id="credentials">
            <div className="grid gap-3">
              {credentials.map((group) => <CredentialCard key={group.title} group={group} />)}
            </div>
          </Section>

          <Section id="contact">
            <div className="contact-panel">
              <p className="section-display">{contact.heading}</p>
              <p className="section-intro">{contact.description}</p>
              <address className="grid justify-items-start gap-2 not-italic">
                <p className="flex items-start gap-2 text-sm text-muted">
                  <MapPin size={16} className="mt-0.5 shrink-0" aria-hidden="true" /> {contact.address}
                </p>
                <LinkSlot href={`mailto:${links.email}`}>
                  <Mail size={17} className="shrink-0" aria-hidden="true" /> {links.email}
                </LinkSlot>
                <LinkSlot href={phoneHref}>
                  <Phone size={16} className="shrink-0" aria-hidden="true" /> {links.phone}
                </LinkSlot>
                <LinkSlot href={links.linkedin}>LinkedIn <ArrowUpRight size={15} aria-hidden="true" /></LinkSlot>
              </address>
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

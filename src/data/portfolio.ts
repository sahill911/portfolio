export const sections = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
] as const;

export type SectionId = (typeof sections)[number]["id"];

export type Project = {
  id: string;
  title: string;
  summary: string;
  image: { src: string; alt: string };
  stack: string[];
  githubUrl: string | null;
  demoUrl: string | null;
  isConcept: boolean;
  caseStudy: { problem: string; approach: string; outcome: string };
};

export type TimelineEntry = {
  title: string;
  organization: string;
  period: string;
  description: string;
  isPlaceholder: boolean;
};

type SkillGroup = { category: string; items: string[] };

export const portfolio = {
  name: "Sahil Mujawar",
  role: "Software Developer / Full-Stack Developer",
  description: "The developer portfolio of Sahil Mujawar, featuring full-stack project concepts and case studies.",
  siteUrl: null as string | null,
  about: {
    heading: "From interface to infrastructure.",
    paragraphs: [
      "I’m Sahil Mujawar, pursuing software development roles with a focus on full-stack web applications.",
      "Add a short bio here about how you got into development, the problems you enjoy working on, and what you’re learning now.",
    ],
  },
  links: {
    github: null as string | null,
    linkedin: null as string | null,
    resume: null as string | null,
    email: null as string | null,
  },
  projects: [
    {
      id: "taskboard",
      title: "Taskboard",
      summary: "A team planning concept for sorting work by status and seeing who owns each task.",
      image: { src: "/projects/taskboard.webp", alt: "Taskboard concept mockup with three columns of tasks and a project sidebar" },
      stack: ["Next.js", "TypeScript", "PostgreSQL"],
      githubUrl: null,
      demoUrl: null,
      isConcept: true,
      caseStudy: {
        problem: "Small teams need a shared view of what’s underway and what’s blocked.",
        approach: "Prototype a three-column board, with task ownership and a keyboard-accessible way to move cards.",
        outcome: "After building it, document how people found and updated tasks and what changed after feedback.",
      },
    },
    {
      id: "ledger",
      title: "Ledger",
      summary: "A personal finance dashboard concept for spotting spending patterns at a glance.",
      image: { src: "/projects/ledger.webp", alt: "Ledger concept mockup with spending totals, a bar chart, and category breakdowns" },
      stack: ["React", "Node.js", "SQLite"],
      githubUrl: null,
      demoUrl: null,
      isConcept: true,
      caseStudy: {
        problem: "A long list of transactions makes it hard to tell which categories drive monthly spending.",
        approach: "Group a sample dataset by category and pair the chart with a readable transaction table.",
        outcome: "After building it, record how you checked data accuracy and chart accessibility.",
      },
    },
    {
      id: "fieldnotes",
      title: "Fieldnotes",
      summary: "A reading tracker concept for saving articles and finding notes worth revisiting.",
      image: { src: "/projects/fieldnotes.webp", alt: "Fieldnotes concept mockup with a saved reading list, tags, and an open note" },
      stack: ["Next.js", "Tailwind CSS", "Markdown"],
      githubUrl: null,
      demoUrl: null,
      isConcept: true,
      caseStudy: {
        problem: "A folder of bookmarks rarely captures why a link was worth saving.",
        approach: "Prototype a reading list with short notes, tags, and search across titles and notes.",
        outcome: "After building it, describe how you tested finding a saved article and what you’d improve.",
      },
    },
  ] satisfies Project[],
  experience: [
    {
      title: "Your role",
      organization: "Company, internship, or volunteer organization",
      period: "Start date – end date",
      description: "Add a verified role and describe what you worked on, how you contributed, and the outcome.",
      isPlaceholder: true,
    },
  ] satisfies TimelineEntry[],
  skills: {
    isPlaceholder: true,
    groups: [
      { category: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
      { category: "Backend & data", items: ["Node.js", "REST APIs", "SQL"] },
      { category: "Tools & workflow", items: ["Git", "GitHub", "Vercel"] },
    ] satisfies SkillGroup[],
  },
  education: [
    {
      title: "Your degree or program",
      organization: "Institution name",
      period: "Start year – end year",
      description: "Add your institution, qualification, and any relevant coursework you’d like to share.",
      isPlaceholder: true,
    },
  ] satisfies TimelineEntry[],
  contact: {
    heading: "Let’s get in touch.",
    description: "I’m interested in software development and full-stack roles. For opportunities or project conversations, reach out through the links below.",
  },
};

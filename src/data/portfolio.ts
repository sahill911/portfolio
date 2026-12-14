export const sectionLabels = {
  about: "About",
  projects: "Projects",
  experience: "Experience",
  skills: "Skills",
  education: "Education",
  credentials: "Credentials",
  contact: "Contact",
} as const;

export type SectionId = keyof typeof sectionLabels;

export const sections = (Object.keys(sectionLabels) as SectionId[]).map((id) => ({
  id,
  label: sectionLabels[id],
}));

export type Project = {
  id: string;
  title: string;
  summary: string;
  image: { src: string; alt: string } | null;
  stack: string[];
  githubUrl: string | null;
  demoUrl: string | null;
  isConcept: boolean;
  caseStudy: { problem: string; approach: string; outcome: string } | null;
};

export type TimelineEntry = {
  title: string;
  organization: string;
  period: string;
  highlights: string[];
};

export type CredentialGroup = {
  title: string;
  entries: {
    title: string;
    description?: string;
    url: string;
  }[];
};

type SkillGroup = { category: string; items: string[] };

export const portfolio = {
  name: "Sahil Mujawar",
  role: "Software Developer / Full-Stack Developer",
  description: "Sahil Mujawar’s developer portfolio. Explore his enterprise technical support and software development experience, Azure certifications, and published research.",
  siteUrl: null as string | null,
  about: {
    heading: "From enterprise support to software development.",
    paragraphs: [
      "I’m Sahil Mujawar, based in Pune. My background includes helping customers resolve hardware, software, and network issues and troubleshooting enterprise servers at Hewlett Packard Enterprise.",
      "During my software development internship, I used BERT to identify topics in biometric patents. I’m now pursuing software development and full-stack roles, where I can bring that same approach to diagnosing problems and building solutions.",
    ],
  },
  links: {
    github: null as string | null,
    linkedin: "https://www.linkedin.com/in/sahil-mujawar-b35236195/",
    resume: null as string | null,
    email: "sahil911911@gmail.com",
    phone: "+91 93258 03757",
  },
  projects: [] as Project[],
  projectsIntro: "I’m working on new projects. I’ll share them here as they’re ready.",
  experience: [
    {
      title: "Technical Solutions Consultant (L1 Compute Engineer)",
      organization: "Hewlett Packard Enterprise (HPE)",
      period: "Aug 2024 – Present",
      highlights: [
        "Diagnosed and resolved enterprise server issues involving hardware, RAID storage, and software upgrades.",
        "Configured and maintained Red Hat, SUSE, and VMware ESXi environments. Analyzed system logs, performance metrics, and diagnostic reports to identify and troubleshoot issues.",
        "Partnered with cross-functional teams on critical issues and contributed to technical troubleshooting documentation.",
      ],
    },
    {
      title: "Software Development Engineer I Intern",
      organization: "Assasa Technologies",
      period: "May 2022 – Aug 2022",
      highlights: [
        "Implemented BERT topic modeling for a corpus of biometric patents.",
        "Cleaned and preprocessed patent data for the model.",
      ],
    },
  ] satisfies TimelineEntry[],
  skills: [
    {
      category: "Technical skills",
      items: ["Salesforce (SFDC)", "Linux", "VMware", "Microsoft Azure", "Software troubleshooting and repair", "Data analysis", "Microsoft Office"],
    },
    {
      category: "Professional skills",
      items: ["Problem-solving", "Communication", "Presentations", "Customer-focused support"],
    },
    { category: "Languages", items: ["English", "Hindi", "Marathi"] },
  ] satisfies SkillGroup[],
  education: [
    {
      title: "Master of Computer Applications (MCA)",
      organization: "MIT World Peace University, Pune",
      period: "2021–2023",
      highlights: ["CGPA: 9.40"],
    },
    {
      title: "Bachelor of Computer Applications (BCA)",
      organization: "Savitribai Phule Pune University",
      period: "2018–2021",
      highlights: ["Percentage: 74.04%"],
    },
  ] satisfies TimelineEntry[],
  credentials: [
    {
      title: "Certifications",
      entries: [
        {
          title: "Microsoft Certified: Azure Fundamentals (AZ-900)",
          url: "https://drive.google.com/file/d/1dDgdU-ZV2ajQoVhvkX9u4X70jZ6vYuZV/view?usp=sharing",
        },
        {
          title: "Microsoft Certified: Azure Data Fundamentals (DP-900)",
          url: "https://drive.google.com/file/d/1hD-_CpGYn1DEQ_tEFNe-JVvSr0vgkyYn/view?usp=sharing",
        },
        {
          title: "Computer Hardware Installation & Repairing",
          url: "https://drive.google.com/file/d/1O52LwJnHaaj-mj5f-sawscU2ZNgjihV3/view?usp=sharing",
        },
        {
          title: "Computer Network & Troubleshooting",
          url: "https://drive.google.com/file/d/1O4iDXdN_MoxIsQ8uGHHtO7_3VWGVJZCo/view?usp=sharing",
        },
      ],
    },
    {
      title: "Publication",
      entries: [
        {
          title: "Crop Recommendation System in India",
          description: "International Journal of Recent Engineering Research and Development (IJRERD), May–June 2024.",
          url: "https://drive.google.com/file/d/1nDzSIG9C3pzLsFuBRiT6PQ2K-8mXXMPr/view?usp=sharing",
        },
      ],
    },
    {
      title: "Community & involvement",
      entries: [
        {
          title: "Innovation, Technology, & Society workshop",
          description: "Contributed to discussions at the workshop hosted by CESS Nuffield–FLAME University.",
          url: "https://drive.google.com/file/d/1O6lIqWWwuWQ_pOMSNoSSGmLuEGrlxeJ-/view?usp=sharing",
        },
        {
          title: "Dattatraya Foundation",
          description: "Volunteered with the NGO on community service initiatives.",
          url: "https://drive.google.com/file/d/1O63CgiSqZI0UwkgpqmvkJ4t2Ap1Ei78T/view?usp=sharing",
        },
      ],
    },
  ] satisfies CredentialGroup[],
  contact: {
    heading: "Let’s get in touch.",
    description: "I’m interested in software development and full-stack roles. Reach out to discuss opportunities or projects.",
    address: "Kausar Baugh, Pune 411048, Maharashtra, India",
  },
};

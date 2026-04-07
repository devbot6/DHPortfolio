import type { SiteContent } from "@/types/portfolio";

export const siteConfig = {
  siteUrl: undefined,
  initials: "DH",
  name: "Devon Hulse",
  role: "Computer Science Student at Mercer University",
  tagline:
    "Junior studying computer science with minors in Mathematics and Mechatronics Engineering, interested in programming intelligent robotic systems.",
  summary:
    "This portfolio highlights my robotics and software projects, along with the experience and technical skills I want recruiters to see.",
  location: undefined,
  availability: undefined,
  email: "devhulse04@icloud.com",
  phone: "478-213-7540",
  resumeHref: undefined,
  navigation: [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ],
  heroActions: [
    {
      label: "View Projects",
      href: "#projects",
      variant: "primary",
    },
    {
      label: "Contact",
      href: "#contact",
      variant: "secondary",
    },
  ],
  heroStats: [
    { value: "04", label: "featured portfolio projects" },
    { value: "03", label: "areas of study across computer science, math, and mechatronics" },
    { value: "01", label: "clear audience: recruiters reviewing technical potential" },
  ],
  heroPanels: [
    {
      label: "Current focus",
      value: "Programming intelligent robotic systems and building software-backed technical projects",
    },
    {
      label: "Audience",
      value: "Recruiters looking at my software, AI, and robotics-oriented work",
    },
    {
      label: "Education",
      value: "Mercer University junior majoring in Computer Science with minors in Mathematics and Mechatronics Engineering",
    },
  ],
  focusAreas: [
    "Robotics-oriented software and systems thinking",
    "Projects presented clearly for recruiting conversations",
    "Academic background spanning software, math, and mechatronics",
  ],
  aboutParagraphs: [
    "I am currently a junior at Mercer University studying computer science with minors in Mathematics and Mechatronics Engineering. My main interest is programming intelligent robotic systems and working on projects that connect software with real-world technical problems.",
    "This portfolio is focused on giving recruiters a straightforward view of the work I have been building. The emphasis is on selected projects and the tools behind them rather than broad filler content.",
  ],
  designPrinciples: [],
  education: {
    school: "Mercer University",
    degree: "B.S. in Computer Science, Minors in Mathematics and Mechatronics Engineering",
    timeline: "Current Junior",
    note: "Interested in programming intelligent robotic systems.",
  },
  quickFacts: [
    {
      label: "Primary audience",
      value: "Recruiters",
    },
    {
      label: "Portfolio focus",
      value: "Selected project work with concise technical context",
    },
    {
      label: "Interest area",
      value: "Intelligent robotic systems",
    },
  ],
  socialLinks: [
    {
      label: "Name",
      value: "Devon Hulse",
    },
    {
      label: "Email",
      value: "devhulse04@icloud.com",
      href: "mailto:devhulse04@icloud.com",
    },
    {
      label: "Phone",
      value: "478-213-7540",
      href: "tel:4782137540",
    },
    {
      label: "GitHub",
      value: "github.com/devbot6",
      href: "https://github.com/devbot6",
    },
    {
      label: "LinkedIn",
      value: "linkedin.com/in/devon-hulse-488ba9280",
      href: "https://www.linkedin.com/in/devon-hulse-488ba9280/",
    },
  ],
  contactTitle: "Get in touch.",
  contactBody:
    "If you are recruiting for software, AI, or robotics-related opportunities, I can be reached directly by email or phone.",
  contactFocus: [],
  footerNote:
    "Built with Next.js, TypeScript, and Tailwind CSS.",
} satisfies SiteContent;

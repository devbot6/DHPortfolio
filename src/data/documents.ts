import type { DocumentItem } from "@/types/portfolio";

export const documents: DocumentItem[] = [
  {
    title: "Resume",
    description:
      "One-page placeholder resume intended to be replaced with your real internship-ready document.",
    typeLabel: "PDF",
    updated: "Apr 2026",
    href: "/documents/avery-thompson-resume.pdf",
    kind: "pdf",
  },
  {
    title: "Technical Portfolio",
    description:
      "A short sample portfolio packet for sharing project summaries and visual references during recruiting.",
    typeLabel: "PDF",
    updated: "Apr 2026",
    href: "/documents/technical-portfolio.pdf",
    kind: "pdf",
  },
  {
    title: "Controls Case Study",
    description:
      "Sample writeup showing how a project can be framed around problem definition, iteration, and validation.",
    typeLabel: "PDF",
    updated: "Apr 2026",
    href: "/documents/control-systems-case-study.pdf",
    kind: "pdf",
  },
  {
    title: "Skills Matrix",
    description:
      "Downloadable CSV placeholder that demonstrates how supporting artifacts can live alongside a portfolio site.",
    typeLabel: "CSV",
    updated: "Apr 2026",
    href: "/downloads/skills-matrix.csv",
    kind: "download",
    download: true,
  },
];

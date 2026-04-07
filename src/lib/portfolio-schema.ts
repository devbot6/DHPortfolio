import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site";

export function buildPersonSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    description: siteConfig.summary,
    url: siteConfig.siteUrl,
    jobTitle: siteConfig.role,
    email: siteConfig.email,
    telephone: siteConfig.phone,
    address: siteConfig.location
      ? {
          "@type": "PostalAddress",
          addressLocality: siteConfig.location,
        }
      : undefined,
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: siteConfig.education.school,
    },
    sameAs: siteConfig.socialLinks
      .map((item) => item.href)
      .filter((href): href is string => Boolean(href && href.startsWith("http"))),
    knowsAbout: [
      "Mechatronics",
      "Software engineering",
      "Embedded systems",
      "Mechanical design",
      "Electrical prototyping",
    ],
    workExample: projects.slice(0, 4).map((project) => ({
      "@type": "CreativeWork",
      name: project.title,
      description: project.summary,
      url: project.links?.[0]?.href,
    })),
  };
}

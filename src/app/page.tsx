import { AboutSection } from "@/components/sections/about-section";
import { ContactSection } from "@/components/sections/contact-section";
import { ExperienceSection } from "@/components/sections/experience-section";
import { HeroSection } from "@/components/sections/hero-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { SkillsSection } from "@/components/sections/skills-section";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { experience } from "@/data/experience";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site";
import { skillGroups } from "@/data/skills";
import { buildPersonSchema } from "@/lib/portfolio-schema";

export default function Home() {
  const personSchema = buildPersonSchema();

  return (
    <>
      <div className="relative overflow-x-clip">
        <div
          aria-hidden="true"
          className="subtle-grid pointer-events-none absolute inset-x-0 top-0 -z-10 h-[58rem]"
        />
        <SiteHeader
          initials={siteConfig.initials}
          name={siteConfig.name}
          role={siteConfig.role}
          navigation={siteConfig.navigation}
          resumeHref={siteConfig.resumeHref}
        />
         <main className="mx-auto flex w-full max-w-7xl flex-col gap-24 px-6 pb-20 sm:px-8 lg:px-10">
            <HeroSection siteConfig={siteConfig} />
            <AboutSection siteConfig={siteConfig} />
            <SkillsSection skillGroups={skillGroups} />
            <ExperienceSection experience={experience} />
            <ProjectsSection projects={projects} />
            <ContactSection siteConfig={siteConfig} />
          </main>
        <SiteFooter
          name={siteConfig.name}
          navigation={siteConfig.navigation}
          footerNote={siteConfig.footerNote}
        />
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
    </>
  );
}

import { ProjectCard } from "@/components/project-card";
import { SectionShell } from "@/components/section-shell";
import type { Project } from "@/types/portfolio";

interface ProjectsSectionProps {
  projects: Project[];
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  return (
    <SectionShell
      id="projects"
      eyebrow="Projects"
      title="Selected portfolio projects."
      description="Project cards only show details that have been provided, so missing summaries, tools, links, and images stay omitted instead of appearing as filler."
      delayClass="delay-400"
    >
      <div className="grid gap-6 lg:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </SectionShell>
  );
}

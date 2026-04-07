import Image from "next/image";
import { LinkButton } from "@/components/link-button";
import type { Project, ProjectCategory } from "@/types/portfolio";

interface ProjectCardProps {
  project: Project;
}

const categoryStyles: Record<ProjectCategory, string> = {
  Software: "bg-accent/10 text-accent",
  Mechanical: "bg-accent-warm/10 text-accent-warm",
  Electrical: "bg-accent-electric/10 text-accent-electric",
};

export function ProjectCard({ project }: ProjectCardProps) {
  const categoryStyle = project.category
    ? categoryStyles[project.category] ?? "bg-slate-900/[0.04] text-slate-700"
    : "bg-slate-900/[0.04] text-slate-700";

  return (
    <article className="surface-panel group flex h-full flex-col rounded-[28px] p-6 sm:p-7">
      {project.category || project.year ? (
        <div className="flex items-center justify-between gap-4">
          {project.category ? (
            <span
              className={`inline-flex rounded-full px-3 py-1 font-mono text-[11px] uppercase tracking-[0.22em] ${categoryStyle}`}
            >
              {project.category}
            </span>
          ) : (
            <span />
          )}
          {project.year ? (
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-slate-500">
              {project.year}
            </span>
          ) : null}
        </div>
      ) : null}
      <div className="mt-5">
        <h3 className="text-2xl font-semibold tracking-tight text-slate-900">
          {project.title}
        </h3>
        {project.summary ? (
          <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
            {project.summary}
          </p>
        ) : null}
      </div>
      {project.mediaHref ? (
        project.mediaType === "image" ? (
          <div className="mt-6 overflow-hidden rounded-[22px] border border-slate-900/10 bg-white/70">
            <Image
              src={project.mediaHref}
              alt={project.mediaAlt ?? `${project.title} preview`}
              width={1200}
              height={720}
              className="h-64 w-full object-cover"
            />
          </div>
        ) : (
          <a
            href={project.mediaHref}
            target="_blank"
            rel="noreferrer"
            className="mt-6 block rounded-[22px] border border-slate-900/10 bg-white/70 p-5 hover:bg-white"
          >
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-slate-500">
              Project Document
            </p>
            <p className="mt-3 text-sm font-medium text-slate-800">
              Open supporting PDF
            </p>
          </a>
        )
      ) : null}
      {project.highlights?.length ? (
        <ul className="mt-6 space-y-3 text-sm leading-6 text-slate-600">
          {project.highlights.map((highlight) => (
            <li key={highlight} className="flex gap-3">
              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-slate-400" />
              <span>{highlight}</span>
            </li>
          ))}
        </ul>
      ) : null}
      {project.stack?.length ? (
        <div className="mt-6 flex flex-wrap gap-2">
          {project.stack.map((item) => (
            <span
              key={item}
              className="rounded-full border border-slate-900/10 bg-slate-900/[0.03] px-3 py-1.5 text-xs font-medium text-slate-600"
            >
              {item}
            </span>
          ))}
        </div>
      ) : null}
      {project.links?.length ? (
        <div className="mt-6 flex flex-wrap gap-3 border-t border-slate-900/8 pt-5">
          {project.links.map((link) => (
            <LinkButton key={`${project.title}-${link.label}`} link={link} />
          ))}
        </div>
      ) : null}
    </article>
  );
}

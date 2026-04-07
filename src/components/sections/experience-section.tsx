import { SectionShell } from "@/components/section-shell";
import type { ExperienceItem } from "@/types/portfolio";

interface ExperienceSectionProps {
  experience: ExperienceItem[];
}

export function ExperienceSection({ experience }: ExperienceSectionProps) {
  return (
    <SectionShell
      id="experience"
      eyebrow="Experience"
      title="Experience that supports my robotics and software focus."
      description="This section highlights the internship, research, and robotics leadership experience where I have applied software, AI, and systems work in practice."
      delayClass="delay-300"
    >
      <div className="relative space-y-6 before:absolute before:bottom-0 before:left-[0.8rem] before:top-0 before:hidden before:w-px before:bg-slate-900/10 md:before:block">
        {experience.map((item) => (
          <article
            key={`${item.company}-${item.title}`}
            className="surface-panel relative rounded-[30px] p-6 sm:p-7 md:pl-12"
          >
            <span className="absolute left-4 top-8 hidden h-3.5 w-3.5 rounded-full border-4 border-[#f7f4ee] bg-accent md:block" />
            <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.26em] text-accent">
                  {item.period}
                </p>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm font-medium text-slate-700">
                  {item.company}
                  <span className="text-slate-400"> / </span>
                  {item.location}
                </p>
              </div>
              <div className="max-w-2xl">
                <p className="text-sm leading-7 text-slate-600 sm:text-base">
                  {item.summary}
                </p>
              </div>
            </div>
            <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(240px,0.8fr)]">
              <ul className="space-y-3 text-sm leading-6 text-slate-600">
                {item.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-slate-400" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap content-start gap-2">
                {item.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-full border border-slate-900/10 bg-white/70 px-3 py-1.5 text-xs font-medium text-slate-700"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </SectionShell>
  );
}

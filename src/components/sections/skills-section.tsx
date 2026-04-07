import { SectionShell } from "@/components/section-shell";
import type { SkillGroup } from "@/types/portfolio";

interface SkillsSectionProps {
  skillGroups: SkillGroup[];
}

export function SkillsSection({ skillGroups }: SkillsSectionProps) {
  return (
    <SectionShell
      id="skills"
      eyebrow="Skills"
      title="Technical skills grouped by category."
      description="These are organized from resume material into the areas most relevant to software, AI, robotics, and engineering work."
      delayClass="delay-200"
    >
      <div className="grid gap-6 lg:grid-cols-2">
        {skillGroups.map((group) => (
          <article
            key={group.title}
            className="surface-panel rounded-[28px] p-6 sm:p-7"
          >
            <h3 className="text-2xl font-semibold tracking-tight text-slate-900">
              {group.title}
            </h3>
            <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
              {group.description}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-slate-900/10 bg-white/70 px-3 py-1.5 text-sm font-medium text-slate-700"
                >
                  {skill}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </SectionShell>
  );
}

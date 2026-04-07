import { SectionShell } from "@/components/section-shell";
import type { SiteContent } from "@/types/portfolio";

interface AboutSectionProps {
  siteConfig: SiteContent;
}

export function AboutSection({ siteConfig }: AboutSectionProps) {
  return (
    <SectionShell
      id="about"
      eyebrow="About"
      title="Background and academic focus."
      description="A concise overview of my education, interests, and the kind of work I want to keep building."
      delayClass="delay-100"
    >
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(320px,0.85fr)]">
        <div className="surface-panel rounded-[30px] p-7 sm:p-8">
          <div className="space-y-5 text-base leading-8 text-slate-700">
            {siteConfig.aboutParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        <div className="space-y-6">
          <div className="surface-panel rounded-[30px] p-6 sm:p-7">
            <p className="font-mono text-xs uppercase tracking-[0.26em] text-accent">
              Education
            </p>
            <h3 className="mt-4 text-xl font-semibold text-slate-900">
              {siteConfig.education.school}
            </h3>
            <p className="mt-2 text-sm leading-7 text-slate-700">
              {siteConfig.education.degree}
            </p>
            <p className="mt-1 text-sm text-slate-500">
              {siteConfig.education.timeline}
            </p>
            <p className="mt-4 text-sm leading-6 text-slate-600">
              {siteConfig.education.note}
            </p>
          </div>
          {siteConfig.designPrinciples.length ? (
            <div className="surface-panel rounded-[30px] p-6 sm:p-7">
              <p className="font-mono text-xs uppercase tracking-[0.26em] text-accent-warm">
                Engineering principles
              </p>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-600">
                {siteConfig.designPrinciples.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-accent-warm" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          <div className="surface-panel rounded-[30px] p-6 sm:p-7">
            <p className="font-mono text-xs uppercase tracking-[0.26em] text-accent-electric">
              Quick context
            </p>
            <div className="mt-4 space-y-4">
              {siteConfig.quickFacts.map((fact) => (
                <div key={fact.label}>
                  <p className="text-sm font-medium text-slate-500">{fact.label}</p>
                  <p className="mt-1 text-sm leading-6 text-slate-700">
                    {fact.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}

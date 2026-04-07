import type { SiteContent } from "@/types/portfolio";

interface HeroSectionProps {
  siteConfig: SiteContent;
}

export function HeroSection({ siteConfig }: HeroSectionProps) {
  return (
    <section className="section-fade grid gap-6 pt-4 lg:grid-cols-[minmax(0,1.25fr)_minmax(320px,0.75fr)] lg:items-start">
      <div>
        <span className="inline-flex rounded-full border border-slate-900/10 bg-white/70 px-4 py-2 font-mono text-xs uppercase tracking-[0.28em] text-slate-700">
          Portfolio
        </span>
        <h1 className="mt-5 max-w-4xl text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
          {siteConfig.role}
        </h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600 sm:text-xl">
          {siteConfig.tagline}
        </p>
        <p className="mt-4 max-w-3xl text-base leading-8 text-slate-600">
          {siteConfig.summary}
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          {siteConfig.heroActions.map((action) => {
            const isPrimary = action.variant === "primary";

            return (
              <a
                key={action.label}
                href={action.href}
                download={action.download}
                className={[
                  "inline-flex items-center rounded-full px-5 py-3 text-sm font-medium shadow-sm",
                  isPrimary
                    ? "bg-slate-900 text-white hover:-translate-y-0.5 hover:bg-slate-800"
                    : "border border-slate-900/10 bg-white/80 text-slate-800 hover:-translate-y-0.5 hover:border-slate-900/20 hover:bg-white",
                ].join(" ")}
              >
                {action.label}
              </a>
            );
          })}
          <a
            href={`mailto:${siteConfig.email}`}
            className="inline-flex items-center rounded-full border border-transparent px-5 py-3 text-sm font-medium text-slate-700 hover:bg-white/70 hover:text-slate-900"
          >
            Email
          </a>
        </div>
        <div className="mt-8">
          <p className="font-mono text-xs uppercase tracking-[0.26em] text-slate-500">
            Focus Areas
          </p>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {siteConfig.focusAreas.map((item) => (
              <span
                key={item}
                className="rounded-full border border-slate-900/10 bg-white/80 px-4 py-2 text-sm text-slate-700"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="space-y-4">
        <div className="surface-panel rounded-[28px] p-5 sm:p-6">
          <p className="font-mono text-xs uppercase tracking-[0.26em] text-accent">
            Snapshot
          </p>
          <div className="mt-4 space-y-4">
            {siteConfig.heroPanels.map((panel) => (
              <div key={panel.label}>
                <p className="text-sm font-medium text-slate-500">{panel.label}</p>
                <p className="mt-1 text-base leading-7 text-slate-800">
                  {panel.value}
                </p>
              </div>
            ))}
          </div>
        </div>
        <div className="surface-panel rounded-[28px] p-5 sm:p-6">
            <p className="font-mono text-xs uppercase tracking-[0.26em] text-accent-electric">
              Contact
            </p>
            {siteConfig.availability ? (
              <p className="mt-4 text-base leading-7 text-slate-800">
                {siteConfig.availability}
              </p>
            ) : null}
            <p className="mt-3 text-sm leading-6 text-slate-600">{siteConfig.email}</p>
            {siteConfig.phone ? (
              <p className="mt-2 text-sm leading-6 text-slate-600">{siteConfig.phone}</p>
            ) : null}
        </div>
      </div>
    </section>
  );
}

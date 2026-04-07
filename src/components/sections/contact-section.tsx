import type { SiteContent } from "@/types/portfolio";

interface ContactSectionProps {
  siteConfig: SiteContent;
}

export function ContactSection({ siteConfig }: ContactSectionProps) {
  return (
    <section
      id="contact"
      className="surface-panel section-fade rounded-[34px] scroll-mt-28 p-7 sm:p-8"
    >
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(320px,0.9fr)] lg:items-start">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-accent">
            Contact
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            {siteConfig.contactTitle}
          </h2>
          <p className="mt-5 max-w-3xl text-base leading-8 text-slate-700">
            {siteConfig.contactBody}
          </p>
          {siteConfig.contactFocus.length ? (
            <ul className="mt-6 space-y-3 text-sm leading-6 text-slate-600">
              {siteConfig.contactFocus.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          ) : null}
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center rounded-full bg-slate-900 px-5 py-3 text-sm font-medium text-white hover:-translate-y-0.5 hover:bg-slate-800"
            >
              Email Me
            </a>
            {siteConfig.phone ? (
              <a
                href={`tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`}
                className="inline-flex items-center rounded-full border border-slate-900/10 bg-white/70 px-5 py-3 text-sm font-medium text-slate-800 hover:-translate-y-0.5 hover:border-slate-900/20 hover:bg-white"
              >
                Call Me
              </a>
            ) : null}
            {siteConfig.resumeHref ? (
              <a
                href={siteConfig.resumeHref}
                download
                className="inline-flex items-center rounded-full border border-slate-900/10 bg-white/70 px-5 py-3 text-sm font-medium text-slate-800 hover:-translate-y-0.5 hover:border-slate-900/20 hover:bg-white"
              >
                Download Resume
              </a>
            ) : null}
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {siteConfig.socialLinks.map((item) => {
            const isExternal = item.href?.startsWith("http");

            if (!item.href) {
              return (
                <div
                  key={`${item.label}-${item.value}`}
                  className="rounded-[26px] border border-slate-900/10 bg-white/70 p-5"
                >
                  <p className="font-mono text-xs uppercase tracking-[0.24em] text-slate-500">
                    {item.label}
                  </p>
                  <p className="mt-3 text-sm font-medium text-slate-800 sm:text-base">
                    {item.value}
                  </p>
                </div>
              );
            }

            return (
              <a
                key={`${item.label}-${item.value}`}
                href={item.href}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noreferrer" : undefined}
                className="rounded-[26px] border border-slate-900/10 bg-white/70 p-5 hover:-translate-y-0.5 hover:bg-white"
              >
                <p className="font-mono text-xs uppercase tracking-[0.24em] text-slate-500">
                  {item.label}
                </p>
                <p className="mt-3 text-sm font-medium text-slate-800 sm:text-base">
                  {item.value}
                </p>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

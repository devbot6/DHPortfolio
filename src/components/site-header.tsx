import type { NavItem } from "@/types/portfolio";

interface SiteHeaderProps {
  initials: string;
  name: string;
  role: string;
  navigation: NavItem[];
  resumeHref?: string;
}

export function SiteHeader({
  initials,
  name,
  role,
  navigation,
  resumeHref,
}: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-50">
      <div className="mx-auto max-w-7xl px-6 pt-4 sm:px-8 lg:px-10">
        <div className="surface-panel rounded-[28px] px-5 py-4 sm:px-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <a href="#" className="flex items-center gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-900 text-sm font-semibold tracking-[0.2em] text-white">
                {initials}
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900">{name}</p>
                <p className="text-sm text-slate-600">{role}</p>
              </div>
            </a>
            <div className="flex flex-col gap-3 lg:items-end">
              <nav className="flex flex-wrap gap-3 text-sm text-slate-600">
                {navigation.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="rounded-full px-3 py-1.5 hover:bg-white hover:text-slate-900"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
              {resumeHref ? (
                <a
                  href={resumeHref}
                  download
                  className="inline-flex items-center rounded-full border border-slate-900/10 bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:-translate-y-0.5 hover:bg-slate-800"
                >
                  Resume PDF
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

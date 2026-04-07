import type { NavItem } from "@/types/portfolio";

interface SiteFooterProps {
  name: string;
  navigation: NavItem[];
  footerNote: string;
}

export function SiteFooter({ name, navigation, footerNote }: SiteFooterProps) {
  return (
    <footer className="mx-auto mt-8 w-full max-w-7xl px-6 pb-10 sm:px-8 lg:px-10">
      <div className="border-t border-slate-900/10 py-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-semibold text-slate-900">
              {name} Portfolio
            </p>
            <p className="mt-1 max-w-2xl text-sm leading-6 text-slate-600">
              {footerNote}
            </p>
          </div>
          <div className="flex flex-wrap gap-3 text-sm text-slate-600">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full px-3 py-1.5 hover:bg-white hover:text-slate-900"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

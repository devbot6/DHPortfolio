import {
  ArrowDownToLine,
  ArrowUpRight,
  ExternalLink,
  FileText,
  FolderGit2,
  MonitorSmartphone,
} from "lucide-react";
import type { DocumentItem, ProjectLink } from "@/types/portfolio";

interface LinkButtonProps {
  link: ProjectLink | DocumentItem;
}

const iconMap = {
  github: FolderGit2,
  demo: MonitorSmartphone,
  pdf: FileText,
  download: ArrowDownToLine,
  external: ExternalLink,
};

export function LinkButton({ link }: LinkButtonProps) {
  const Icon = iconMap[link.kind];
  const isExternal =
    link.kind === "github" ||
    link.kind === "demo" ||
    link.kind === "external" ||
    link.href.startsWith("http");

  return (
    <a
      href={link.href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noreferrer" : undefined}
      download={link.download}
      className="inline-flex items-center gap-2 rounded-full border border-slate-900/10 bg-white/80 px-3.5 py-2 text-sm font-medium text-slate-700 shadow-sm hover:-translate-y-0.5 hover:border-slate-900/20 hover:bg-white hover:text-slate-900"
    >
      <Icon className="h-4 w-4" strokeWidth={1.8} />
      <span>{"title" in link ? link.title : link.label}</span>
      {isExternal ? <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} /> : null}
    </a>
  );
}

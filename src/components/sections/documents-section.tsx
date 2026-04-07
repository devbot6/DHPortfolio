import { LinkButton } from "@/components/link-button";
import { SectionShell } from "@/components/section-shell";
import type { DocumentItem } from "@/types/portfolio";

interface DocumentsSectionProps {
  documents: DocumentItem[];
}

export function DocumentsSection({ documents }: DocumentsSectionProps) {
  return (
    <SectionShell
      id="documents"
      eyebrow="Documents"
      title="Resume and supporting materials live alongside the portfolio."
      description="Internship recruiting often benefits from more than a single PDF. This section makes it easy to share resumes, case studies, and downloadable supporting files."
    >
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {documents.map((document) => (
          <article
            key={document.title}
            className="surface-panel flex h-full flex-col rounded-[28px] p-6"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="rounded-full bg-slate-900/[0.04] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.24em] text-slate-600">
                {document.typeLabel}
              </span>
              <span className="text-xs text-slate-500">{document.updated}</span>
            </div>
            <h3 className="mt-5 text-xl font-semibold tracking-tight text-slate-900">
              {document.title}
            </h3>
            <p className="mt-3 flex-1 text-sm leading-7 text-slate-600">
              {document.description}
            </p>
            <div className="mt-6">
              <LinkButton link={document} />
            </div>
          </article>
        ))}
      </div>
    </SectionShell>
  );
}

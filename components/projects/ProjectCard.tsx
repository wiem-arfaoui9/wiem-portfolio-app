import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getCaptures } from "@/lib/captures";
import { Project } from "@/types";

/** Aperçu : capture d'écran si `image` est renseignée, sinon l'architecture du projet. */
function Preview({ project }: { project: Project }) {
  const [capture] = getCaptures(project);
  if (capture) {
    return (
      <div className="relative aspect-[16/10] border-b border-border-subtle">
        <Image src={capture.src} alt={capture.title} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover object-top" />
      </div>
    );
  }
  return (
    <div data-theme="dark" className="arch-preview relative flex aspect-[16/10] flex-col items-center justify-center gap-2">
      <div className="grid-overlay absolute inset-0" />
      {project.architecture.map((s) => (
        <span key={s.label} className="arch-card relative flex w-44 items-center gap-2.5 rounded-lg px-3 py-2 font-mono text-xs text-ink">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-violet-soft" />
          {s.label}
        </span>
      ))}
    </div>
  );
}

export default function ProjectCard({ project }: { project: Project }) {
  const shown = project.technologies.slice(0, 5);
  const rest = project.technologies.length - shown.length;

  return (
    <Link
      href={`/projects/${project.slug}`}
      data-cursor="pointer"
      className="glass group flex h-full flex-col overflow-hidden rounded-xl transition-colors hover:border-violet-soft"
    >
      <Preview project={project} />
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-display text-2xl font-bold text-ink">{project.name}</h3>
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border-subtle text-ink transition-colors group-hover:border-violet group-hover:bg-violet group-hover:text-white">
            <ArrowRight size={16} aria-hidden />
          </span>
        </div>
        <p className="mt-1 text-sm font-semibold text-violet-soft">
          {project.kind === project.status.label.split(" ")[0] ? project.status.label : `${project.kind}, ${project.status.label.toLowerCase()}`}
        </p>
        <p className="mt-3 leading-relaxed text-ink-muted">{project.tagline}</p>
        <div className="mt-auto flex flex-wrap gap-2 pt-5">
          {shown.map((t) => (
            <span key={t} className="rounded-md border border-border-subtle bg-bg px-2.5 py-1 text-xs font-semibold text-ink-muted">
              {t}
            </span>
          ))}
          {rest > 0 && <span className="rounded-md border border-border-subtle px-2.5 py-1 text-xs font-semibold text-ink">+{rest}</span>}
        </div>
      </div>
    </Link>
  );
}

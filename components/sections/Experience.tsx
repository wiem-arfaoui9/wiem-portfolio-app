import { Briefcase } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { experience } from "@/data/experience";

const items = [...experience].reverse(); // du plus récent au plus ancien

export default function Experience() {
  return (
    <section id="experience" className="relative px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="02 / Stages" title="Stages en entreprise." />
        <ol className="relative mt-12 flex flex-col gap-6 border-l border-border-subtle pl-6 sm:pl-8">
          {items.map((item) => (
            <li key={item.title + item.date} className="relative">
              <span className="absolute -left-[31px] top-8 h-3.5 w-3.5 rounded-full border-[3px] border-bg bg-violet ring-2 ring-violet/25 sm:-left-[39px]" />
              <div className="glass flex flex-col gap-5 rounded-lg p-6 sm:flex-row sm:gap-6">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg border border-border-subtle text-violet-soft">
                  <Briefcase size={24} aria-hidden />
                </span>
                <div>
                  <p className="text-sm font-bold text-amber">{item.date}</p>
                  <h3 className="mt-1 font-display text-xl font-bold text-ink">{item.title}</h3>
                  <p className="mt-1 text-sm text-ink-muted">{item.place}</p>
                  <p className="mt-3 max-w-3xl leading-relaxed text-ink-muted">{item.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.tags.map((t) => (
                      <span key={t} className="rounded-full border border-border-subtle bg-bg px-3 py-1 text-xs font-semibold text-ink">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

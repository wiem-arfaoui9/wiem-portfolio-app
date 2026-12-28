"use client";

import { useState } from "react";
import { Database, Monitor, Plug, Server, Wrench } from "lucide-react";
import TechIcon from "@/components/ui/TechIcon";
import { skills, skillCategories } from "@/data/skills";
import type { SkillCategory } from "@/types";

const icons = { Backend: Server, Frontend: Monitor, API: Plug, "Bases de données": Database, "DevOps et outils": Wrench };

export default function Skills() {
  const [active, setActive] = useState<SkillCategory>("Backend");

  return (
    <section id="skills" className="relative px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center font-display text-4xl font-bold tracking-tight text-ink md:text-6xl">Compétences</h2>
        <div className="mx-auto mt-5 h-1.5 w-22 rounded-full bg-gradient-to-r from-violet to-cyan" />

        <div role="group" aria-label="Catégories de compétences" className="mt-10 flex flex-wrap justify-center gap-3">
          {skillCategories.map((cat) => {
            const Icon = icons[cat];
            const on = active === cat;
            return (
              <button
                key={cat}
                aria-pressed={on}
                onClick={() => setActive(cat)}
                data-cursor="pointer"
                className={`flex cursor-pointer items-center gap-2.5 rounded-full border px-5 py-3 font-bold transition-colors sm:px-6 ${
                  on ? "border-violet bg-violet text-white" : "border-border-subtle bg-bg-elevated text-ink-muted hover:text-ink"
                }`}
              >
                <Icon size={18} aria-hidden />
                {cat}
              </button>
            );
          })}
        </div>

        <ul className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
          {skills
            .filter((s) => s.category === active)
            .map((skill) => (
              <li key={skill.name} className="glass flex flex-col items-center rounded-lg px-3 py-8 text-center">
                <span className="flex h-17 w-17 items-center justify-center rounded-lg border border-violet/25 bg-violet/10 text-violet-soft">
                  <TechIcon name={skill.name} size={34} />
                </span>
                <h3 className="mt-5 font-display text-lg font-bold text-ink sm:text-xl">{skill.name}</h3>
                {skill.usedIn && <p className="mt-1 text-sm text-ink-muted">{skill.usedIn}</p>}
              </li>
            ))}
        </ul>
      </div>
    </section>
  );
}

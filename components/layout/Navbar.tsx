"use client";

import { Fragment, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Briefcase, CodeXml, FileDown, House, Layers, Moon, Sun, User } from "lucide-react";
import { LinkedinIcon } from "@/components/ui/BrandIcons";
import { useTheme } from "@/components/ThemeProvider";
import { socials } from "@/data/nav";

const sections = [
  { id: "hero", label: "Accueil", icon: House },
  { id: "about", label: "À propos", icon: User },
  { id: "experience", label: "Stages", icon: Briefcase },
  { id: "projects", label: "Projets", icon: CodeXml },
  { id: "skills", label: "Compétences", icon: Layers },
];

const item =
  "group relative flex h-10 w-10 items-center justify-center rounded-full text-ink-muted transition-colors hover:text-violet-soft sm:h-13 sm:w-13";

function Tip({ children }: { children: string }) {
  return (
    <span className="pointer-events-none absolute -top-11 hidden whitespace-nowrap rounded-md bg-ink px-2.5 py-1 text-xs font-medium text-bg opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 sm:block">
      {children}
    </span>
  );
}

/** Barre de navigation flottante, en bas de l'écran. */
export default function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const [visible, setVisible] = useState("hero");

  useEffect(() => {
    if (pathname !== "/") return;
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setVisible(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    document.querySelectorAll("main section[id]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  const active = pathname === "/" ? visible : "projects";

  return (
    <header className="fixed inset-x-0 bottom-4 z-50 flex justify-center px-2">
      <nav
        aria-label="Navigation principale"
        className="flex items-center rounded-full border border-border-subtle bg-bg-elevated px-1.5 py-1.5 shadow-[0_12px_36px_-10px_rgba(15,23,42,0.35)] sm:px-3 sm:py-2"
      >
        {sections.map((s, i) => {
          const on = active === s.id;
          return (
            <Fragment key={s.id}>
              {i > 0 && <span className="hidden h-7 w-px bg-border-subtle sm:mx-1 sm:block" />}
              <a
                href={`/#${s.id}`}
                aria-label={s.label}
                aria-current={on ? "true" : undefined}
                className={`${item} ${on ? "bg-violet/12 text-violet-soft" : ""}`}
              >
                <s.icon size={21} />
                {on && <span className="absolute bottom-1 h-1 w-1 rounded-full bg-violet-soft sm:bottom-1.5" />}
                <Tip>{s.label}</Tip>
              </a>
            </Fragment>
          );
        })}
        <span className="mx-0.5 h-7 w-px bg-border-subtle sm:mx-1" />
        {socials.linkedin && (
          <a href={socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={item}>
            <LinkedinIcon size={18} />
            <Tip>LinkedIn</Tip>
          </a>
        )}
        {socials.cv && (
          <a href={socials.cv} download="CV_Wiem_Arfaoui.pdf" aria-label="Télécharger le CV" className={item}>
            <FileDown size={21} />
            <Tip>Télécharger le CV</Tip>
          </a>
        )}
        <button onClick={toggleTheme} aria-label="Changer de thème" className={`${item} cursor-pointer`}>
          {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
          <Tip>{theme === "dark" ? "Mode clair" : "Mode sombre"}</Tip>
        </button>
      </nav>
    </header>
  );
}

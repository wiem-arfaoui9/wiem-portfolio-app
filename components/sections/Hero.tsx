"use client";

import { motion } from "framer-motion";
import { ChevronDown, FileDown } from "lucide-react";
import MagneticButton from "@/components/ui/MagneticButton";
import TechIcon from "@/components/ui/TechIcon";
import ArchitectureDiagram from "./ArchitectureDiagram";
import { socials } from "@/data/nav";

/** Logos autour de la carte : position, couleurs et décalage du flottement. */
const orbit = [
  { name: "React", pos: "right-[8%] top-0", color: "bg-[#e0f2fe] text-[#0369a1]", delay: "0s" },
  { name: "Base de données", pos: "right-0 top-[42%]", color: "bg-[#ede9fe] text-[#5b4cd6]", delay: "-1.4s" },
  { name: "Java", pos: "right-[7%] bottom-0", color: "bg-[#fce7f3] text-[#be185d]", delay: "-2.8s" },
  { name: "Angular", pos: "left-[5%] bottom-[4%]", color: "bg-[#d1fae5] text-[#047857]", delay: "-4.1s" },
  { name: "Laravel", pos: "left-0 top-[28%]", color: "bg-[#5b4cd6] text-white", delay: "-5s" },
];

export default function Hero() {
  return (
    <section id="hero" className="relative flex min-h-[100svh] items-center overflow-hidden px-6 pb-28 pt-16">
      <div className="grid-overlay pointer-events-none absolute inset-0" />

      <div className="relative mx-auto grid w-full max-w-6xl gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <p className="mb-6 inline-flex items-center gap-2.5 rounded-full bg-violet/10 px-4 py-2 font-mono text-xs text-ink-muted">
            <span className="h-2 w-2 rounded-full bg-amber" />
            Recherche un stage de PFE, 2026/2027
          </p>

          <h1 className="font-display text-5xl font-extrabold leading-[1.06] tracking-tight text-ink sm:text-6xl lg:text-7xl">
            Bonjour, je suis <span className="text-gradient block w-fit pb-2">Wiem Arfaoui</span>
          </h1>

          <p className="mt-4 text-xl font-semibold text-ink sm:text-2xl">
            Étudiante en informatique, développeuse full-stack
          </p>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted md:text-lg">
            En 3e année de licence à l&apos;ISET Zaghouan, j&apos;ai participé au développement d&apos;une application de
            gestion pendant mon stage chez SIGA (Spring Boot, Angular) et je développe deux projets personnels : Minassa
            et SmartDent.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <MagneticButton href="#contact" className="rounded-lg bg-violet font-bold text-white hover:opacity-90">
              Me contacter
            </MagneticButton>
            <MagneticButton href="#projects" className="glass rounded-lg font-bold text-ink hover:border-violet-soft">
              Voir les projets
            </MagneticButton>
            {socials.cv && (
              <MagneticButton
                href={socials.cv}
                download="CV_Wiem_Arfaoui.pdf"
                className="glass font-bold text-ink hover:border-violet-soft"
              >
                <FileDown size={16} className="text-violet-soft" /> Télécharger le CV
              </MagneticButton>
            )}
          </div>

          <a href="#about" className="mt-12 hidden w-fit flex-col items-center gap-2 font-medium text-violet-soft lg:flex">
            Défiler
            <ChevronDown size={20} />
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative mx-auto flex h-[470px] w-full max-w-[500px] items-center justify-center sm:h-[540px]"
        >
          <div className="arch-glow pointer-events-none absolute inset-0 -m-4" />
          <div className="relative w-[250px] sm:w-[290px]">
            <ArchitectureDiagram />
          </div>
          {orbit.map((o) => (
            <span
              key={o.name}
              title={o.name}
              style={{ animationDelay: o.delay }}
              className={`absolute flex h-12 w-12 animate-float items-center justify-center rounded-full shadow-lg sm:h-16 sm:w-16 ${o.pos} ${o.color}`}
            >
              <TechIcon name={o.name} size={26} />
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

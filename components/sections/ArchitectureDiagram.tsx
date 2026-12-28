"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { projects } from "@/data/projects";

const stacks = projects.slice(0, 3).map((p) => ({ name: p.name, steps: p.architecture.map((s) => s.label) }));

export default function ArchitectureDiagram() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setTimeout(() => setIndex((i) => (i + 1) % stacks.length), 4200);
    return () => clearTimeout(id);
  }, [index]);

  const active = stacks[index];

  return (
    <div data-theme="dark" className="arch-card relative w-full rounded-3xl p-6 shadow-2xl sm:p-7">
      <div className="mb-4 flex items-center justify-between">
        <span className="font-mono text-xs uppercase tracking-[0.25em] text-ink-muted">Architecture</span>
        <span className="flex h-1.5 w-1.5 animate-pulse-slow rounded-full bg-cyan" />
      </div>

      <AnimatePresence mode="wait">
        <motion.p
          key={active.name}
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 6 }}
          transition={{ duration: 0.35 }}
          className="mb-5 font-grotesk text-lg font-medium text-ink"
        >
          {active.name}
        </motion.p>
      </AnimatePresence>

      <div className="relative flex flex-col gap-3">
        <span className="absolute bottom-0 left-[11px] top-0 w-0.5 bg-white/15" />
        <motion.span
          className="absolute left-[8px] h-2 w-2 rounded-full bg-cyan"
          animate={{ top: ["0%", "96%"] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "linear" }}
        />

        <AnimatePresence mode="wait">
          <motion.div
            key={active.name}
            initial="hidden"
            animate="show"
            exit="hidden"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.09 } } }}
            className="flex flex-col gap-3"
          >
            {active.steps.map((step) => (
              <motion.div
                key={step}
                variants={{
                  hidden: { opacity: 0, x: -10 },
                  show: { opacity: 1, x: 0 },
                }}
                className="relative flex items-center gap-3 pl-0.5"
              >
                <span className="relative z-10 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0b0d16]">
                  <span className="h-2 w-2 rounded-full bg-violet-soft" />
                </span>
                <span className="w-full rounded-xl border border-white/10 bg-white/[0.06] px-3.5 py-3 font-mono text-sm font-medium text-ink">{step}</span>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-5 flex gap-1.5">
        {stacks.map((s, i) => (
          <button
            key={s.name}
            onClick={() => setIndex(i)}
            aria-label={`Afficher l'architecture de ${s.name}`}
            className={`relative h-1.5 flex-1 cursor-pointer before:absolute before:-inset-y-3 before:inset-x-0 rounded-full transition-colors ${i === index ? "bg-violet-soft" : "bg-white/15"}`}
          />
        ))}
      </div>
    </div>
  );
}

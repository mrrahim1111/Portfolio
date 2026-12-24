"use client";

import { motion } from "framer-motion";
import { LayoutGrid, Server, Cpu, Cloud } from "lucide-react";
import { SKILL_CATEGORIES, type SkillCategory } from "@/data/portfolio";

const ICON_MAP: Record<SkillCategory["icon"], typeof LayoutGrid> = {
  layout: LayoutGrid,
  server: Server,
  cpu: Cpu,
  cloud: Cloud,
};

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-16 lg:px-8 lg:py-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.4 }}
        className="flex max-w-2xl flex-col gap-2"
      >
        <span className="font-mono text-xs uppercase tracking-[0.14em] text-cyan-400">
          02 // SKILLS
        </span>
        <h2 className="font-display text-3xl font-bold tracking-tight text-[#EEF2FF] sm:text-4xl">
          Technical Skills
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {SKILL_CATEGORIES.map((category, idx) => {
          const IconComponent = ICON_MAP[category.icon];
          return (
            <motion.article
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="glass-card group flex h-full flex-col gap-5 rounded-xl border border-cyan-400/30 p-6 transition-all duration-200 hover:-translate-y-1 hover:border-cyan-400 hover:shadow-[0_0_26px_rgba(34,211,238,0.22)]"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-cyan-400/50 bg-[#0C2642]/80 text-cyan-300 shadow-[0_0_16px_rgba(34,211,238,0.22)] transition-shadow duration-200 group-hover:shadow-[0_0_22px_rgba(34,211,238,0.45)]">
                <IconComponent className="h-5 w-5" aria-hidden="true" />
              </div>

              <h3 className="font-display text-xl font-bold text-cyan-300">
                {category.title}
              </h3>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-[#272B54] bg-[#191D42]/85 px-2.5 py-1 font-mono text-xs text-[#EEF2FF] transition-colors group-hover:border-cyan-400/30"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}

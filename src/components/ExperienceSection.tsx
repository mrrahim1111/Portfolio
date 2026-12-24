"use client";

import { motion } from "framer-motion";
import { EXPERIENCE } from "@/data/portfolio";

export function ExperienceSection() {
  return (
    <section
      id="experience"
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
          04 // EXPERIENCE &amp; EDUCATION
        </span>
        <h2 className="font-display text-3xl font-bold tracking-tight text-[#EEF2FF] sm:text-4xl">
          Experience
        </h2>
      </motion.div>

      <div className="relative flex flex-col gap-6 pl-8 sm:pl-10">
        {/* Vertical Glowing Timeline Line */}
        <div
          aria-hidden="true"
          className="absolute bottom-2 left-2 top-2 w-0.5 bg-gradient-to-b from-cyan-400 via-blue-500 to-transparent"
        />

        {EXPERIENCE.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4, delay: idx * 0.08 }}
            className="relative"
          >
            {/* Glowing Timeline Node */}
            <span
              aria-hidden="true"
              className={`absolute -left-[30px] top-6 h-3.5 w-3.5 rounded-full border-2 border-[#070816] sm:-left-[38px] ${
                item.accent === "cyan"
                  ? "bg-cyan-400 shadow-[0_0_14px_rgba(34,211,238,0.95)]"
                  : "bg-blue-400 shadow-[0_0_14px_rgba(59,130,246,0.95)]"
              }`}
            />

            <article className="glass-card flex flex-col gap-3 rounded-xl border border-[#272B54] p-6 transition-all duration-200 hover:border-cyan-400/70 hover:shadow-[0_0_24px_rgba(34,211,238,0.18)]">
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                <h3 className="font-display text-xl font-bold text-cyan-300">
                  {item.role} —{" "}
                  <span className="text-[#EEF2FF]">{item.organization}</span>
                </h3>
                <span className="inline-flex self-start rounded-full border border-cyan-400/35 bg-[#0C2642]/75 px-3 py-1 font-mono text-xs tabular-nums text-cyan-200 sm:self-auto">
                  {item.period}
                </span>
              </div>

              <p className="text-sm leading-relaxed text-[#A5B4D4]">
                {item.description}
              </p>
            </article>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

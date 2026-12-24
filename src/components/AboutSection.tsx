"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ABOUT_DATA } from "@/data/portfolio";

export function AboutSection() {
  return (
    <section
      id="about"
      className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-6 py-16 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20"
    >
      {/* Profile Photo Card */}
      <motion.div
        initial={{ opacity: 0, x: -24 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.45, ease: [0.2, 0, 0, 1] }}
        className="lg:col-span-5"
      >
        <div className="glass-card mx-auto max-w-sm rounded-2xl border border-cyan-400/40 p-3 shadow-[0_0_38px_rgba(34,211,238,0.18)] transition-all duration-300 hover:border-cyan-400/80 hover:shadow-[0_0_48px_rgba(34,211,238,0.28)]">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-[#272B54] bg-[#04050F]">
            <Image
              src={ABOUT_DATA.image}
              alt={ABOUT_DATA.imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover object-top"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#070816]/85 via-[#070816]/30 to-transparent"
            />
          </div>
          <div className="mt-3 flex items-center justify-between px-2 py-1">
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-cyan-300">
              RAHIM KHAN
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#A5B4D4]">
              KAKINADA, AP
            </span>
          </div>
        </div>
      </motion.div>

      {/* Biography & Highlights */}
      <motion.div
        initial={{ opacity: 0, x: 24 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.45, delay: 0.08, ease: [0.2, 0, 0, 1] }}
        className="flex flex-col gap-6 lg:col-span-7"
      >
        <div className="flex flex-col gap-2">
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-cyan-400">
            {ABOUT_DATA.eyebrow}
          </span>
          <h2 className="font-display text-3xl font-bold tracking-tight text-[#EEF2FF] sm:text-4xl">
            {ABOUT_DATA.heading}
          </h2>
        </div>

        <div className="flex flex-col gap-4 text-base leading-relaxed text-[#A5B4D4]">
          {ABOUT_DATA.paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-3">
          {ABOUT_DATA.highlights.map((item) => (
            <div
              key={item.label}
              className="glass-card flex flex-col gap-1.5 rounded-xl border border-[#272B54] p-4 transition-colors duration-200 hover:border-cyan-400/50"
            >
              <span className="font-display text-xl font-bold text-cyan-300">
                {item.value}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#A5B4D4]">
                {item.label}
              </span>
            </div>
          ))}
        </div>

        {/* Soft Skills & Communication */}
        <div className="flex flex-col gap-2.5 pt-1">
          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-cyan-400">
            Soft Skills &amp; Strengths
          </span>
          <div className="flex flex-wrap gap-2">
            {ABOUT_DATA.softSkills.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-cyan-400/30 bg-[#0C2642]/65 px-3 py-1 font-mono text-xs text-cyan-100"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}

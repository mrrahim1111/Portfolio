"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowRight, FileText } from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";

const HeroVisual3D = dynamic(
  () => import("./HeroVisual3D").then((mod) => mod.HeroVisual3D),
  {
    ssr: false,
    loading: () => (
      <div className="w-full max-w-md rounded-2xl border border-cyan-400/30 bg-[#111430]/70 p-3 backdrop-blur-md">
        <div className="aspect-square w-full animate-pulse rounded-xl border border-[#272B54] bg-[#081229]" />
        <div className="mt-3 flex items-center justify-between px-2 py-1">
          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-cyan-300">
            RAHIM KHAN // 2026
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#A5B4D4]">
            AI &amp; DATA SCIENCE
          </span>
        </div>
      </div>
    ),
  }
);

export function HeroSection() {
  return (
    <section
      id="hero"
      className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-6 py-16 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.2, 0, 0, 1] }}
        className="flex flex-col gap-6 lg:col-span-7"
      >
        {/* Status Badge */}
        <div className="inline-flex items-center gap-2.5 self-start rounded-full border border-cyan-400/45 bg-[#0C2642]/75 px-4 py-1.5 shadow-[0_0_16px_rgba(34,211,238,0.18)]">
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.95)]"
          />
          <span className="font-mono text-xs uppercase tracking-[0.12em] text-cyan-200">
            {SITE_CONFIG.availability}
          </span>
        </div>

        {/* Display Heading */}
        <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-[#EEF2FF] sm:text-5xl lg:text-[64px]">
          {SITE_CONFIG.heroGreeting}{" "}
          <span className="bg-gradient-to-r from-cyan-300 via-sky-400 to-blue-500 bg-clip-text text-transparent">
            {SITE_CONFIG.heroName}
          </span>
        </h1>

        {/* Placeholder Introduction */}
        <p className="max-w-xl text-base leading-relaxed text-[#A5B4D4] sm:text-lg">
          {SITE_CONFIG.heroIntro}
        </p>

        {/* Two CTA Buttons */}
        <div className="flex flex-wrap items-center gap-4 pt-2">
          <a
            href="#projects"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-cyan-400 to-blue-500 px-6 py-3.5 font-mono text-sm font-semibold text-[#04101E] shadow-[0_0_24px_rgba(34,211,238,0.4)] transition-all duration-200 hover:scale-[1.02] hover:shadow-[0_0_34px_rgba(34,211,238,0.65)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
          >
            <span>View Projects</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href="#experience"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-cyan-400/60 bg-[#111430]/80 px-6 py-3.5 font-mono text-sm font-medium text-cyan-300 backdrop-blur-md transition-all duration-200 hover:border-cyan-300 hover:bg-[#0E2744]/80 hover:shadow-[0_0_20px_rgba(34,211,238,0.28)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
          >
            <FileText className="h-4 w-4" aria-hidden="true" />
            <span>View Resume</span>
          </a>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.1, ease: [0.2, 0, 0, 1] }}
        className="flex justify-center lg:col-span-5 lg:justify-end"
      >
        <HeroVisual3D />
      </motion.div>
    </section>
  );
}

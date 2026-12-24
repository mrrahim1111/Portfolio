"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Code2, X, Layers } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [modalMode, setModalMode] = useState<"demo" | "repo">("demo");

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const openModal = (project: ProjectItem, mode: "demo" | "repo") => {
    setSelectedProject(project);
    setModalMode(mode);
  };

  return (
    <section
      id="projects"
      className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-16 lg:px-8 lg:py-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
      >
        <div className="flex flex-col gap-2">
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-cyan-400">
            03 // PROJECTS
          </span>
          <h2 className="font-display text-3xl font-bold tracking-tight text-[#EEF2FF] sm:text-4xl">
            Featured Projects
          </h2>
        </div>
        <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#A5B4D4]">
          SELECTED PLACEHOLDER WORK
        </span>
      </motion.div>

      {/* 3-col desktop, 2-col tablet, 1-col mobile */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {PROJECTS.map((project, idx) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: idx * 0.08 }}
            className="glass-card group flex h-full flex-col overflow-hidden rounded-xl border border-[#272B54] transition-all duration-200 hover:-translate-y-1 hover:border-cyan-400/80 hover:shadow-[0_0_30px_rgba(34,211,238,0.24)]"
          >
            {/* Large Top Image Area with Zoom Effect */}
            <div className="relative aspect-video w-full overflow-hidden border-b border-[#272B54] bg-[#04050F]">
              <Image
                src={project.image}
                alt={project.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0C0E24]/70 via-transparent to-transparent opacity-80"
              />
            </div>

            {/* Card Body */}
            <div className="flex flex-1 flex-col gap-4 p-6">
              <header className="flex flex-col gap-2">
                <span className="inline-flex self-start rounded-full border border-cyan-400/40 bg-[#0C2642]/80 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.1em] text-cyan-200 shadow-[0_0_12px_rgba(34,211,238,0.16)]">
                  {project.category}
                </span>
                <h3 className="mt-1 font-display text-xl font-bold text-cyan-300 transition-colors group-hover:text-cyan-200">
                  {project.title}
                </h3>
              </header>

              <p className="flex-1 text-sm leading-relaxed text-[#A5B4D4]">
                {project.description}
              </p>

              {/* Technology Tags */}
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-[#272B54] bg-[#191D42]/90 px-2.5 py-1 font-mono text-[11px] text-[#A5B4D4]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Action Links */}
              <footer className="flex items-center justify-between gap-3 border-t border-[#272B54] pt-4">
                {project.demoUrl ? (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-cyan-300 transition-colors hover:text-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400"
                  >
                    <span>{project.demoLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => openModal(project, "demo")}
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-cyan-300 transition-colors hover:text-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400"
                  >
                    <span>{project.demoLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}

                {project.repoUrl ? (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#A5B4D4] transition-colors hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400"
                  >
                    <span>{project.repoLabel}</span>
                    <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => openModal(project, "repo")}
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#A5B4D4] transition-colors hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400"
                  >
                    <span>{project.repoLabel}</span>
                    <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </footer>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Interactive Project Placeholder Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#04050F]/80 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card relative w-full max-w-lg rounded-2xl border border-cyan-400/50 p-6 shadow-[0_0_40px_rgba(34,211,238,0.24)]"
            >
              <button
                type="button"
                aria-label="Close project preview"
                onClick={() => setSelectedProject(null)}
                className="absolute right-4 top-4 rounded-lg border border-[#272B54] bg-[#111430] p-2 text-[#A5B4D4] transition-colors hover:border-cyan-400 hover:text-cyan-300"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              <div className="flex items-center gap-2 text-cyan-400">
                <Layers className="h-4 w-4" aria-hidden="true" />
                <span className="font-mono text-xs uppercase tracking-[0.12em]">
                  {modalMode === "demo"
                    ? "Live Demo Placeholder"
                    : "Repository Placeholder"}
                </span>
              </div>

              <h3
                id="project-modal-title"
                className="mt-3 font-display text-2xl font-bold text-[#EEF2FF]"
              >
                {selectedProject.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#A5B4D4]">
                {selectedProject.details}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {selectedProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-cyan-400/30 bg-[#0C2642]/70 px-2.5 py-1 font-mono text-xs text-cyan-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="rounded-lg bg-gradient-to-r from-cyan-400 to-blue-500 px-5 py-2.5 font-mono text-xs font-semibold text-[#04101E] shadow-[0_0_18px_rgba(34,211,238,0.35)] transition-shadow hover:shadow-[0_0_26px_rgba(34,211,238,0.6)]"
                >
                  Close Preview
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

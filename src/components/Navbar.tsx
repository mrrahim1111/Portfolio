"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { NAV_LINKS, SITE_CONFIG } from "@/data/portfolio";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors duration-200 ${
        scrolled
          ? "border-[#272B54] bg-[#070816]/85 backdrop-blur-md shadow-[0_4px_30px_rgba(4,5,15,0.65)]"
          : "border-[#272B54]/60 bg-[#070816]/65 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-6 px-6 lg:px-8">
        {/* Circular Glowing Logo Placeholder */}
        <a
          href="#hero"
          className="group flex items-center gap-3.5 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-cyan-400/80 bg-[#111430] shadow-[0_0_16px_rgba(34,211,238,0.4)] transition-shadow duration-200 group-hover:shadow-[0_0_24px_rgba(34,211,238,0.75)]">
            <span className="font-display text-lg font-bold tracking-wider text-cyan-300">
              {SITE_CONFIG.initials}
            </span>
          </div>
          <div className="flex flex-col">
            <span className="font-display text-lg font-bold tracking-wider text-[#EEF2FF]">
              {SITE_CONFIG.brandName}
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-cyan-400">
              {SITE_CONFIG.brandSubtitle}
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono text-sm tracking-wide text-[#A5B4D4] transition-colors duration-150 hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400"
            >
              {link.label}
            </a>
          ))}

          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-cyan-400 to-blue-500 px-5 py-2.5 font-mono text-sm font-semibold text-[#04101E] shadow-[0_0_20px_rgba(34,211,238,0.35)] transition-all duration-200 hover:scale-[1.02] hover:shadow-[0_0_28px_rgba(34,211,238,0.65)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
          >
            <span>Contact Me</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#3B3F6E] bg-[#111430]/90 text-cyan-300 transition-colors hover:border-cyan-400 md:hidden focus-visible:outline-2 focus-visible:outline-cyan-400"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-[#272B54] bg-[#0C0E24]/95 backdrop-blur-lg md:hidden"
          >
            <div className="flex flex-col gap-2 px-6 py-5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleLinkClick}
                  className="rounded-lg px-3 py-2.5 font-mono text-sm text-[#A5B4D4] transition-colors hover:bg-[#191D42] hover:text-cyan-300"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={handleLinkClick}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-cyan-400 to-blue-500 px-5 py-3 font-mono text-sm font-semibold text-[#04101E] shadow-[0_0_20px_rgba(34,211,238,0.35)]"
              >
                <span>Contact Me</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

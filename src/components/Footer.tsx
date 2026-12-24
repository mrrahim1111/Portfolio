import { Code2, Share2, Mail } from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-[#272B54] bg-[#04050F]/90">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-7 sm:flex-row lg:px-8">
        {/* Logo & Copyright */}
        <div className="flex items-center gap-3">
          <div className="flex h-7 w-7 items-center justify-center rounded-full border border-cyan-400/70 bg-[#111430] shadow-[0_0_12px_rgba(34,211,238,0.35)]">
            <span className="font-display text-xs font-bold text-cyan-300">
              {SITE_CONFIG.initials}
            </span>
          </div>
          <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#A5B4D4]">
            {SITE_CONFIG.copyright}
          </span>
        </div>

        {/* Social Links */}
        <div className="flex items-center gap-3">
          <a
            href={SITE_CONFIG.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Rahim Khan on GitHub"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#272B54] bg-[#111430] text-[#A5B4D4] transition-all duration-200 hover:border-cyan-400 hover:text-cyan-300 hover:shadow-[0_0_14px_rgba(34,211,238,0.3)]"
          >
            <Code2 className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={SITE_CONFIG.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Rahim Khan on LinkedIn"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#272B54] bg-[#111430] text-[#A5B4D4] transition-all duration-200 hover:border-cyan-400 hover:text-cyan-300 hover:shadow-[0_0_14px_rgba(34,211,238,0.3)]"
          >
            <Share2 className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            aria-label="Email Rahim Khan"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#272B54] bg-[#111430] text-[#A5B4D4] transition-all duration-200 hover:border-cyan-400 hover:text-cyan-300 hover:shadow-[0_0_14px_rgba(34,211,238,0.3)]"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}

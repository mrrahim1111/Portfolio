"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  AtSign,
  Send,
  CheckCircle2,
  Copy,
  Check,
  Code2,
  Share2,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!name.trim()) {
      nextErrors.name = "Please enter your name.";
    }
    if (!email.trim()) {
      nextErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!message.trim()) {
      nextErrors.message = "Please enter a message.";
    } else if (message.trim().length < 10) {
      nextErrors.message = "Message must be at least 10 characters.";
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
      setName("");
      setEmail("");
      setMessage("");
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45 }}
        className="glass-card grid grid-cols-1 items-start gap-10 rounded-2xl border border-cyan-400/45 p-6 shadow-[0_0_40px_rgba(34,211,238,0.14)] sm:p-10 lg:grid-cols-12"
      >
        {/* Left Contact Info */}
        <div className="flex flex-col gap-5 lg:col-span-5">
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-cyan-400">
            05 // CONTACT
          </span>

          <h2 className="font-display text-3xl font-bold tracking-tight text-[#EEF2FF] sm:text-4xl">
            Get in{" "}
            <span className="bg-gradient-to-r from-cyan-300 to-blue-500 bg-clip-text text-transparent">
              Touch
            </span>
          </h2>

          <p className="text-sm leading-relaxed text-[#A5B4D4] sm:text-base">
            Interested in collaborating on AI/ML projects, software development,
            or business opportunities? Reach out directly or send a message.
          </p>

          <div className="flex flex-col gap-3 pt-2">
            <div className="flex flex-wrap items-center gap-3 text-sm text-[#EEF2FF]">
              <Mail className="h-4 w-4 shrink-0 text-cyan-400" aria-hidden="true" />
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="font-mono text-xs transition-colors hover:text-cyan-300 sm:text-sm"
              >
                {SITE_CONFIG.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex items-center gap-1 rounded-md border border-[#272B54] bg-[#191D42] px-2 py-1 font-mono text-[11px] text-cyan-300 transition-colors hover:border-cyan-400"
              >
                {copied ? (
                  <>
                    <Check className="h-3 w-3" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex items-center gap-3 text-sm text-[#EEF2FF]">
              <Phone
                className="h-4 w-4 shrink-0 text-cyan-400"
                aria-hidden="true"
              />
              <a
                href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, "")}`}
                className="font-mono text-xs transition-colors hover:text-cyan-300 sm:text-sm"
              >
                {SITE_CONFIG.phone}
              </a>
            </div>

            <div className="flex items-center gap-3 text-sm text-[#A5B4D4]">
              <MapPin
                className="h-4 w-4 shrink-0 text-cyan-400"
                aria-hidden="true"
              />
              <span className="font-mono text-xs sm:text-sm">
                {SITE_CONFIG.location}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={SITE_CONFIG.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#272B54] bg-[#111430] px-3 py-1.5 font-mono text-xs text-cyan-300 transition-colors hover:border-cyan-400 hover:text-cyan-200"
              >
                <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href={SITE_CONFIG.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#272B54] bg-[#111430] px-3 py-1.5 font-mono text-xs text-cyan-300 transition-colors hover:border-cyan-400 hover:text-cyan-200"
              >
                <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right Contact Form */}
        <div className="lg:col-span-7">
          {submitted ? (
            <div
              role="status"
              className="flex flex-col items-start gap-4 rounded-xl border border-cyan-400/50 bg-[#0C2642]/55 p-6"
            >
              <div className="flex items-center gap-2.5 text-cyan-300">
                <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                <h3 className="font-display text-xl font-bold">
                  Message Validated (Placeholder)
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-[#A5B4D4]">
                Your message passed form validation. Connect this form to your
                preferred email API or backend endpoint when deploying.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="rounded-lg border border-cyan-400/60 bg-[#111430] px-4 py-2 font-mono text-xs text-cyan-300 transition-colors hover:border-cyan-300"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="flex flex-col gap-5"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="flex flex-col gap-1.5">
                  <span className="font-mono text-xs uppercase tracking-[0.08em] text-cyan-300">
                    Name
                  </span>
                  <input
                    type="text"
                    name="name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors({ ...errors, name: undefined });
                    }}
                    placeholder="Your Name"
                    aria-invalid={Boolean(errors.name)}
                    className="w-full rounded-lg border border-[#272B54] bg-[#0C0E24]/90 px-4 py-2.5 text-sm text-[#EEF2FF] placeholder:text-[#A5B4D4]/50 transition-all focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 focus:shadow-[0_0_16px_rgba(34,211,238,0.22)]"
                  />
                  {errors.name && (
                    <span role="alert" className="font-mono text-xs text-rose-400">
                      {errors.name}
                    </span>
                  )}
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-mono text-xs uppercase tracking-[0.08em] text-cyan-300">
                    Email
                  </span>
                  <div className="relative flex items-center">
                    <AtSign
                      className="pointer-events-none absolute left-3.5 h-4 w-4 text-cyan-400"
                      aria-hidden="true"
                    />
                    <input
                      type="email"
                      name="email"
                      inputMode="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email)
                          setErrors({ ...errors, email: undefined });
                      }}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      className="w-full rounded-lg border border-[#272B54] bg-[#0C0E24]/90 py-2.5 pl-10 pr-4 text-sm text-[#EEF2FF] placeholder:text-[#A5B4D4]/50 transition-all focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 focus:shadow-[0_0_16px_rgba(34,211,238,0.22)]"
                    />
                  </div>
                  {errors.email && (
                    <span role="alert" className="font-mono text-xs text-rose-400">
                      {errors.email}
                    </span>
                  )}
                </label>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="font-mono text-xs uppercase tracking-[0.08em] text-cyan-300">
                  Message
                </span>
                <textarea
                  name="message"
                  rows={4}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message)
                      setErrors({ ...errors, message: undefined });
                  }}
                  placeholder="Write your message here..."
                  aria-invalid={Boolean(errors.message)}
                  className="w-full rounded-lg border border-[#272B54] bg-[#0C0E24]/90 px-4 py-2.5 text-sm text-[#EEF2FF] placeholder:text-[#A5B4D4]/50 transition-all focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 focus:shadow-[0_0_16px_rgba(34,211,238,0.22)]"
                />
                {errors.message && (
                  <span role="alert" className="font-mono text-xs text-rose-400">
                    {errors.message}
                  </span>
                )}
              </label>

              <div className="flex justify-end pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-cyan-400 to-blue-500 px-6 py-3 font-mono text-sm font-semibold text-[#04101E] shadow-[0_0_22px_rgba(34,211,238,0.35)] transition-all duration-200 hover:scale-[1.02] hover:shadow-[0_0_32px_rgba(34,211,238,0.6)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Send Message</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </motion.div>
    </section>
  );
}

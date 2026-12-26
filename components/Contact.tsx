"use client";

import { useRef, useState } from "react";
import Reveal from "@/components/Skills/Reveal";

/**
 * DRAF PERTAMA — email dan tautan di bawah ini placeholder.
 * Ganti EMAIL, dan tambahkan username/profilmu di setiap href.
 */
const CONTENT = {
  heading: "Let's work together.",
  intro:
    "Have a project, a question, or just want to say hi? Send me a message and I'll get back to you.",
  email: "hello@yourdomain.com",
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/" },
    { label: "Behance", href: "https://www.behance.net/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
  ],
};

const YEAR = new Date().getFullYear();

const ring =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5f5f5]";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTENT.email);
      setCopied(true);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard tidak tersedia: pengunjung tetap bisa klik emailnya langsung
    }
  };

  return (
    <section id="contact" className="bg-[#1A171C] px-4 pb-10 pt-28 md:px-8 md:pt-40">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <h2 className="max-w-4xl font-[family-name:var(--font-poppins)] text-[clamp(2.75rem,9vw,7rem)] font-semibold leading-[0.95] tracking-[-0.06em] text-[#f5f5f5]">
            {CONTENT.heading}
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-10 md:mt-20 md:grid-cols-12 md:gap-16">
          <Reveal className="md:col-span-7">
            <p className="max-w-md font-[family-name:var(--font-serif)] text-lg leading-relaxed text-[#939393] md:text-xl">
              {CONTENT.intro}
            </p>

            <a
              href={`mailto:${CONTENT.email}`}
              className={`mt-8 inline-block break-all font-[family-name:var(--font-poppins)] text-2xl font-medium tracking-tight text-[#f5f5f5] underline decoration-white/30 underline-offset-8 transition-colors hover:text-[#B4B2B9] hover:decoration-[#B4B2B9] md:text-4xl ${ring}`}
            >
              {CONTENT.email}
            </a>

            <div className="mt-6 flex items-center gap-4">
              <button
                type="button"
                onClick={copyEmail}
                className={`rounded-full border border-white/20 px-5 py-2.5 font-[family-name:var(--font-poppins)] text-sm font-semibold text-[#f5f5f5] transition-colors hover:bg-white/10 ${ring}`}
              >
                {copied ? "Copied" : "Copy email"}
              </button>
              <span aria-live="polite" className="sr-only">
                {copied ? "Email copied to clipboard" : ""}
              </span>
            </div>
          </Reveal>

          <Reveal className="md:col-span-5" delay={0.1}>
            <ul className="border-b border-white/10">
              {CONTENT.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group flex items-center justify-between border-t border-white/10 py-5 font-[family-name:var(--font-poppins)] text-lg font-semibold text-[#f5f5f5] transition-colors hover:text-[#B4B2B9] ${ring}`}
                  >
                    {s.label}
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    >
                      <line x1="7" y1="17" x2="17" y2="7" />
                      <polyline points="7 7 17 7 17 17" />
                    </svg>
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Footer */}
        <div className="mt-24 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center md:mt-32">
          <p className="font-[family-name:var(--font-serif)] text-base text-[#939393]">
            &copy; {YEAR} Ilham. All rights reserved.
          </p>
          <a
            href="#home"
            className={`font-[family-name:var(--font-poppins)] text-sm font-semibold text-[#B4B2B9] transition-colors hover:text-[#f5f5f5] ${ring}`}
          >
            Back to top
          </a>
        </div>
      </div>
    </section>
  );
}
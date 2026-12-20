"use client";

import { motion, useReducedMotion } from "framer-motion";

function Icon({ children }: { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-6 w-6"
    >
      {children}
    </svg>
  );
}

const BrandingIcon = (
  <Icon>
    <path d="M12 19l7-7 3 3-7 7-3-3z" />
    <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
    <path d="M2 2l7.6 7.6" />
    <circle cx="11" cy="11" r="2" />
  </Icon>
);

const SocialIcon = (
  <Icon>
    <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
    <line x1="12" y1="18" x2="12.01" y2="18" />
  </Icon>
);

const PrintIcon = (
  <Icon>
    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
    <line x1="3" y1="9" x2="21" y2="9" />
    <line x1="9" y1="21" x2="9" y2="9" />
  </Icon>
);

/**
 * DRAF PERTAMA — semua teks di bawah ini adalah placeholder untuk di-review.
 * Ganti isi CONTENT dengan ceritamu sendiri tanpa perlu menyentuh layout.
 */
const CONTENT = {
  lead: "I'm Ilham, a graphic designer who turns ideas into clear, lasting visuals.",
  paragraphs: [
    "I believe good design is quiet. It removes the noise so a message can be understood at a glance. My work leans on clean layouts, considered typography, and restrained color, so each project feels intentional rather than decorated.",
    "I work with brands, small businesses, and individuals to shape how they look and feel, from the first sketch to the final files. Every project starts with listening: what you want to say, who needs to hear it, and where it will live.",
  ],
  services: [
    {
      title: "Branding & identity",
      icon: BrandingIcon,
      description:
        "Logos, color systems, and guidelines that keep a brand consistent everywhere it appears.",
    },
    {
      title: "Social media design",
      icon: SocialIcon,
      description:
        "Templates and campaign visuals that look cohesive in the feed and are easy to keep producing.",
    },
    {
      title: "Print & layout",
      icon: PrintIcon,
      description:
        "Posters, brochures, packaging, and editorial layouts prepared for production.",
    },
  ],
};

function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function About() {
  return (
    <section
      id="about"
      className="bg-[#1A171C] px-4 py-28 md:px-8 md:py-40"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <h2 className="font-[family-name:var(--font-poppins)] text-[clamp(2.75rem,9vw,7rem)] font-semibold leading-none tracking-[-0.06em] text-[#f5f5f5]">
            About Me
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-12 md:mt-24 md:grid-cols-12 md:gap-16">
          {/* Foto (placeholder) */}
          <Reveal className="md:col-span-5 md:self-start md:sticky md:top-32">
            {/* Ganti div ini dengan <Image src="/ilham.jpg" alt="Portrait of Ilham" ... /> */}
            <div
              role="img"
              aria-label="Portrait of Ilham (placeholder)"
              className="flex aspect-[4/5] w-full items-end rounded-3xl border border-white/10 bg-[#2a262c] p-6"
            >
              <span className="font-[family-name:var(--font-poppins)] text-sm font-medium text-[#B4B2B9]">
                Your photo goes here
              </span>
            </div>
          </Reveal>

          {/* Cerita */}
          <div className="md:col-span-7">
            <Reveal>
              <p className="font-[family-name:var(--font-poppins)] text-2xl font-medium leading-snug tracking-tight text-[#f5f5f5] md:text-4xl">
                {CONTENT.lead}
              </p>

              <div className="mt-8 max-w-[34rem] space-y-5 font-[family-name:var(--font-serif)] text-lg leading-relaxed text-[#939393] md:text-xl">
                {CONTENT.paragraphs.map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </div>

              <a
                href="#contact"
                className="mt-10 inline-block font-[family-name:var(--font-poppins)] text-sm font-semibold text-[#f5f5f5] underline decoration-white/30 underline-offset-8 transition-colors hover:text-[#B4B2B9] hover:decoration-[#B4B2B9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5f5f5]"
              >
                Get in touch
              </a>
            </Reveal>
          </div>
        </div>

        {/* Layanan: memanjang ke samping */}
        <Reveal className="mt-24 md:mt-32">
          <h3 className="font-[family-name:var(--font-poppins)] text-xl font-semibold tracking-tight text-[#f5f5f5]">
            What I do
          </h3>
          <ul className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
            {CONTENT.services.map((service) => (
              <li
                key={service.title}
                className="group flex flex-col items-start border-t border-white/10 pt-8"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-[#B4B2B9] transition-colors duration-300 group-hover:border-white/25 group-hover:text-[#f5f5f5]">
                  {service.icon}
                </span>
                <p className="mt-6 font-[family-name:var(--font-poppins)] text-lg font-semibold text-[#f5f5f5]">
                  {service.title}
                </p>
                <p className="mt-2 font-[family-name:var(--font-serif)] text-lg leading-relaxed text-[#939393]">
                  {service.description}
                </p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
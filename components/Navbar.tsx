"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const LINKS = [
  { id: "about", label: "About Me" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "tools", label: "Tools" },
  { id: "contact", label: "Contact" },
];

// Muncul sesaat setelah huruf terakhir "Portfolio" selesai animasi (~1.6 detik)
const NAVBAR_DELAY = 1.7;

export default function Navbar() {
  const reduceMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  // Navbar mengecil saat halaman di-scroll
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Menandai section yang sedang terlihat (butuh elemen dengan id yang sama)
  useEffect(() => {
    const sections = ["home", ...LINKS.map((l) => l.id)]
      .map((id) => document.getElementById(id))
      .filter(
      (el): el is HTMLElement => el !== null,
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const spring = reduceMotion
    ? { duration: 0 }
    : { type: "spring" as const, stiffness: 380, damping: 32 };

  return (
    <motion.header
      initial={reduceMotion ? false : { opacity: 0, y: -24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: NAVBAR_DELAY, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-6 md:pt-8"
    >
      <nav
        aria-label="Main"
        className={[
          "relative w-full overflow-hidden rounded-[1.75rem] border border-white/15 md:rounded-full",
          "backdrop-blur-2xl backdrop-saturate-150",
          "transition-all duration-500 ease-out motion-reduce:transition-none",
          scrolled
            ? "max-w-[34rem] bg-white/[0.12] shadow-[0_8px_32px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.28)]"
            : "max-w-[44rem] bg-white/[0.07] shadow-[0_4px_24px_rgba(0,0,0,0.25),inset_0_1px_0_rgba(255,255,255,0.18)]",
        ].join(" ")}
      >
        {/* Kilau kaca: gradasi tipis dari atas */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/[0.14] via-transparent to-transparent"
        />

        <div
          className={[
            "relative flex items-center justify-between px-3 transition-all duration-500 motion-reduce:transition-none md:justify-center",
            scrolled ? "py-2" : "py-3",
          ].join(" ")}
        >
          <a
            href="#"
            className="px-3 font-[family-name:var(--font-poppins)] text-sm font-semibold text-[#f5f5f5] md:hidden"
          >
            Ilham
          </a>

          {/* Desktop */}
          <ul className="hidden items-center gap-1 md:flex">
            {LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className="relative block rounded-full px-4 py-2 font-[family-name:var(--font-poppins)] text-sm font-semibold text-white/60 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-white/70"
                >
                  {active === link.id && (
                    <motion.span
                      layoutId="nav-active-desktop"
                      transition={spring}
                      className="absolute inset-0 rounded-full bg-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.25)]"
                    />
                  )}
                  <span className="relative">{link.label}</span>
                </a>
              </li>
            ))}
          </ul>

          {/* Tombol menu mobile */}
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className="relative flex h-9 w-9 items-center justify-center rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-white/70 md:hidden"
          >
            <motion.span
              className="absolute h-0.5 w-5 rounded-full bg-[#f5f5f5]"
              animate={open ? { rotate: 45, y: 0 } : { rotate: 0, y: -4 }}
              transition={spring}
            />
            <motion.span
              className="absolute h-0.5 w-5 rounded-full bg-[#f5f5f5]"
              animate={open ? { rotate: -45, y: 0 } : { rotate: 0, y: 4 }}
              transition={spring}
            />
          </button>
        </div>

        {/* Menu mobile: pill melebar menjadi panel */}
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              id="mobile-menu"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative md:hidden"
            >
              <ul className="flex flex-col gap-1 px-3 pb-3">
                {LINKS.map((link) => (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      onClick={() => setOpen(false)}
                      className="relative block rounded-full px-4 py-2.5 font-[family-name:var(--font-poppins)] text-base font-semibold text-white/80"
                    >
                      {active === link.id && (
                        <motion.span
                          layoutId="nav-active-mobile"
                          transition={spring}
                          className="absolute inset-0 rounded-full bg-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.25)]"
                        />
                      )}
                      <span className="relative">{link.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
}
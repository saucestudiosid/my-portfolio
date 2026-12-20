"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const WORD = "Portfolio";

export default function Hero() {
  const reduceMotion = useReducedMotion();

  // Hover interaktif hanya untuk perangkat dengan mouse (PC)
  const [canHover, setCanHover] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    setCanHover(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setCanHover(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col items-center justify-center px-4 py-28 text-center bg-[#131114]"
    >
      <motion.p
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.1 }}
        className="font-[family-name:var(--font-serif)] text-xl italic text-[#939393] sm:text-2xl md:text-3xl"
      >
        Hi, My Name is <span className="font-bold text-[#f5f5f5]">Ilham</span>,
        and this is my
      </motion.p>

      <h1
        aria-label={WORD}
        className="mt-2 font-[family-name:var(--font-poppins)] text-[clamp(3.25rem,16vw,15rem)] font-semibold leading-none tracking-[-0.07em] text-[#f5f5f5]"
      >
        {WORD.split("").map((char, i) => (
          // Lapisan luar: animasi masuk
          <motion.span
            key={i}
            aria-hidden="true"
            className="inline-block"
            initial={reduceMotion ? false : { opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.3 + i * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {/* Lapisan dalam: efek membesar saat di-hover */}
            <motion.span
              className="inline-block cursor-default"
              whileHover={canHover ? { scale: 1.12 } : undefined}
              transition={{ type: "spring", stiffness: 300, damping: 18, mass: 0.6 }}
            >
              {char}
            </motion.span>
          </motion.span>
        ))}
      </h1>

      {/* Peran */}
      <motion.p
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.4, ease: [0.22, 1, 0.36, 1] }}
        className="mt-4 flex flex-wrap items-baseline justify-center gap-x-3 md:mt-6"
      >
        <span
          className="text-2xl italic text-[#939393] md:text-4xl"
          style={{ fontFamily: '"Times New Roman", Times, serif' }}
        >
          as a
        </span>
        <span className="font-[family-name:var(--font-poppins)] text-2xl font-semibold tracking-tight text-[#f5f5f5] md:text-4xl">
          Graphic Designer
        </span>
      </motion.p>

      {/* CTA */}
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.6, ease: [0.22, 1, 0.36, 1] }}
        className="mt-10 flex flex-col items-center gap-3 sm:flex-row"
      >
        <motion.a
          href="#projects"
          whileHover={canHover ? { scale: 1.04 } : undefined}
          whileTap={{ scale: 0.97 }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
          className="rounded-full bg-[#f5f5f5] px-7 py-3.5 font-[family-name:var(--font-poppins)] text-sm font-semibold text-[#131114] transition-colors hover:bg-[#B4B2B9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5f5f5]"
        >
          View my projects
        </motion.a>
        <motion.a
          href="#contact"
          whileHover={canHover ? { scale: 1.04 } : undefined}
          whileTap={{ scale: 0.97 }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
          className="rounded-full border border-white/20 px-7 py-3.5 font-[family-name:var(--font-poppins)] text-sm font-semibold text-[#f5f5f5] transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5f5f5]"
        >
          Contact Me
        </motion.a>
      </motion.div>

      {/* Petunjuk scroll */}
      <motion.a
        href="#about"
        aria-label="Scroll to About Me"
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 2.2 }}
        className="absolute inset-x-0 bottom-8 mx-auto flex w-fit flex-col items-center gap-3 font-[family-name:var(--font-poppins)] text-xs font-medium text-[#939393] transition-colors hover:text-[#f5f5f5]"
      >
        Scroll
        <span className="relative h-10 w-px overflow-hidden bg-white/15">
          <motion.span
            className="absolute inset-x-0 top-0 h-4 bg-[#f5f5f5]"
            animate={reduceMotion ? undefined : { y: [-16, 40] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </motion.a>
    </section>
  );
}
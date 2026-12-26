"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTime,
  useTransform,
  type MotionValue,
} from "framer-motion";
import BlackHole from "./Background/BlackHole";

const WORD = "Portfolio";
const CARD_COUNT = 8; // total kartu yang melayang di hero
const DEAL_COUNT = 5; // kartu yang dibagikan dan bisa dibalik

/**
 * GAMBAR KARTU — isi dengan path gambar di /public (rasio 3:4, mis. 800x1066).
 * FRONT_IMAGES : 12 grafis yang melayang di hero (5 pertama = kartu yang dibagikan)
 * REVEAL_IMAGES: 5 grafis BERBEDA yang muncul saat kartu dibalik
 * Kosong/undefined = placeholder warna polos.
 */
const FRONT_IMAGES: (string | undefined)[] = [
  "/cards/front-01.jpeg",
  "/cards/front-02.jpeg",
  "/cards/front-03.jpeg",
  "/cards/front-04.jpg",
  "/cards/front-05.jpg",
  "/cards/front-06.jpg",
    "/cards/front-07-v2.JPG",
  "/cards/front-08.JPG",
];
const REVEAL_IMAGES: (string | undefined)[] = [
  // "/cards/reveal-01.jpg",
];

/** Warna placeholder (dari palet) */
const TONES = [
  { bg: "#2a262c", light: false },
  { bg: "#5F5D66", light: false },
  { bg: "#8E8C94", light: true },
  { bg: "#B4B2B9", light: true },
];

/* ---------- Posisi kartu ---------- */

type Scatter = {
  x: number; // vw dari tengah
  y: number; // vh dari tengah
  rz: number;
  rx: number;
  ry: number;
  s: number; // skala
  speed: number; // kecepatan melayang (rad/ms)
  phase: number;
};

// 12 posisi acak-tapi-tertata; 5 pertama adalah kartu yang nanti dibagikan
const SCATTER: Scatter[] = [
  { x: -34, y: -22, rz: -8, rx: 8, ry: 18, s: 1.0, speed: 0.0009, phase: 0.2 },
  { x: -18, y: 24, rz: 6, rx: -6, ry: 22, s: 1.1, speed: 0.0007, phase: 1.4 },
  { x: 3, y: -30, rz: -4, rx: 10, ry: -14, s: 0.9, speed: 0.001, phase: 2.6 },
  { x: 22, y: 20, rz: 8, rx: -8, ry: -20, s: 1.15, speed: 0.0008, phase: 3.3 },
  { x: 36, y: -16, rz: -6, rx: 6, ry: -22, s: 1.0, speed: 0.0011, phase: 4.1 },
  { x: -42, y: 8, rz: 4, rx: 0, ry: 24, s: 0.85, speed: 0.0007, phase: 5.0 },
  { x: -8, y: -8, rz: -10, rx: 6, ry: 12, s: 1.2, speed: 0.0009, phase: 0.9 },
  { x: 12, y: 4, rz: 5, rx: -4, ry: -12, s: 1.0, speed: 0.001, phase: 1.9 },
  { x: 40, y: 24, rz: -7, rx: 8, ry: -18, s: 0.8, speed: 0.0008, phase: 2.2 },
  { x: -26, y: 36, rz: 7, rx: -6, ry: 16, s: 0.9, speed: 0.0012, phase: 3.8 },
  { x: 28, y: -36, rz: 3, rx: 6, ry: -10, s: 0.85, speed: 0.0007, phase: 4.6 },
  { x: -2, y: 34, rz: -5, rx: 4, ry: 8, s: 1.0, speed: 0.0009, phase: 5.7 },
];

type Layout = {
  w: number; // lebar kartu (vw)
  spread: number; // pengali sebaran horizontal
  dealX: (i: number) => number;
  dealY: (i: number) => number;
  dealRz: (i: number) => number;
};

const DESKTOP: Layout = {
  w: 14,
  spread: 1,
  dealX: (i) => (i - 2) * 16.2,
  dealY: () => -6,
  dealRz: (i) => (i - 2) * 1.6,
};

// Di mobile kartu sedikit bertumpuk membentuk kipas
const MOBILE: Layout = {
  w: 26,
  spread: 0.8,
  dealX: (i) => (i - 2) * 13.2,
  dealY: (i) => -8 + Math.abs(i - 2) * 1.0,
  dealRz: (i) => (i - 2) * 7,
};

/* ---------- Fungsi bantu animasi ---------- */

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const seg = (p: number, a: number, b: number) => clamp01((p - a) / (b - a));
const ease = (t: number) => t * t * (3 - 2 * t);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

type CardKey = "x" | "y" | "rz" | "rx" | "ry" | "scale";

/**
 * Posisi satu kartu berdasarkan progres scroll (p, 0–1) dan waktu (t, ms):
 *  1) melayang di hero  2) berkumpul + terbalik jadi tumpukan  3) dibagikan
 */
function compute(
  i: number,
  p: number,
  t: number,
  L: Layout,
  floatOn: boolean,
): Record<CardKey, number> {
  const sc = SCATTER[i];
  const dealt = i < DEAL_COUNT;

  const g = ease(seg(p, 0.06 + i * 0.008, 0.38 + i * 0.008)); // berkumpul
  const f = ease(seg(p, 0.12 + i * 0.008, 0.34 + i * 0.008)); // terbalik
  const d = dealt ? ease(seg(p, 0.52 + i * 0.03, 0.64 + i * 0.03)) : 0; // dibagikan

  const amp = floatOn ? 1 - g : 0; // melayang berhenti saat jadi tumpukan
  const bob = Math.sin(t * sc.speed + sc.phase);
  const bob2 = Math.cos(t * sc.speed * 0.8 + sc.phase);

  // Offset kecil agar tumpukan terlihat natural, bukan lurus sempurna
  const stx = (((i * 37) % 5) - 2) * 0.15;
  const sty = (((i * 53) % 5) - 2) * 0.12;
  const strz = (((i * 29) % 7) - 3) * 1.2;

  const baseX = lerp(sc.x * L.spread, stx, g);
  const baseY = lerp(sc.y, sty, g);

  return {
    x: lerp(baseX, L.dealX(i), d) + bob2 * amp * 0.8,
    y: lerp(baseY, L.dealY(i), d) - Math.sin(d * Math.PI) * 3 + bob * amp * 2,
    rz: lerp(lerp(sc.rz, strz, g), L.dealRz(i), d) + bob * amp * 3,
    rx: lerp(sc.rx, 0, g) + bob2 * amp * 3,
    ry: lerp(sc.ry, 0, g) + 180 * f + bob * amp * 4,
    scale: lerp(sc.s * 0.8, 1, g),
  };
}

function useCardNumber(
  i: number,
  key: Exclude<CardKey, "x" | "y">,
  progress: MotionValue<number>,
  time: MotionValue<number>,
  L: Layout,
  floatOn: boolean,
): MotionValue<number> {
  return useTransform([progress, time], ([p, t]: number[]) =>
    compute(i, p, t, L, floatOn)[key],
  );
}

function useCardUnit(
  i: number,
  key: "x" | "y",
  unit: "vw" | "vh",
  progress: MotionValue<number>,
  time: MotionValue<number>,
  L: Layout,
  floatOn: boolean,
): MotionValue<string> {
  return useTransform(
    [progress, time],
    ([p, t]: number[]) => `${compute(i, p, t, L, floatOn)[key]}${unit}`,
  );
}

function useIsMobile() {
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    setMobile(mq.matches);
    const onChange = () => setMobile(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return mobile;
}

/* ---------- Kartu ---------- */

const pad = (n: number) => String(n).padStart(2, "0");

function Graphic({
  src,
  alt,
  tone,
  label,
}: {
  src?: string;
  alt: string;
  tone: (typeof TONES)[number];
  label: string;
}) {
  if (src) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(min-width: 768px) 16vw, 30vw"
        className="object-cover"
      />
    );
  }
  return (
    <span
      className="flex h-full w-full items-end p-3 md:p-4"
      style={{ backgroundColor: tone.bg }}
    >
      <span
        className={`font-[family-name:var(--font-poppins)] text-[10px] font-medium md:text-xs ${
          tone.light ? "text-[#131114]" : "text-[#B4B2B9]"
        }`}
      >
        {label}
      </span>
    </span>
  );
}

const faceStyle = {
  backfaceVisibility: "hidden",
  WebkitBackfaceVisibility: "hidden",
} as const;

function Card({
  index,
  progress,
  time,
  layout,
  reduceMotion,
  canFlip,
  flipped,
  onToggle,
}: {
  index: number;
  progress: MotionValue<number>;
  time: MotionValue<number>;
  layout: Layout;
  reduceMotion: boolean;
  canFlip: boolean;
  flipped: boolean;
  onToggle: () => void;
}) {
  const dealt = index < DEAL_COUNT;
  const floatOn = !reduceMotion;

  const x = useCardUnit(index, "x", "vw", progress, time, layout, floatOn);
  const y = useCardUnit(index, "y", "vh", progress, time, layout, floatOn);
  const rz = useCardNumber(index, "rz", progress, time, layout, floatOn);
  const rx = useCardNumber(index, "rx", progress, time, layout, floatOn);
  const ry = useCardNumber(index, "ry", progress, time, layout, floatOn);
  const sc = useCardNumber(index, "scale", progress, time, layout, floatOn);

  // Balikan saat diklik (+180°) dan sedikit membesar
  const click = useMotionValue(0);
  const lift = useMotionValue(1);
  useEffect(() => {
    const opts = { duration: reduceMotion ? 0 : 0.8, ease: [0.22, 1, 0.36, 1] as const };
    const a = animate(click, flipped ? 180 : 0, opts);
    const b = animate(lift, flipped ? 1.05 : 1, opts);
    return () => {
      a.stop();
      b.stop();
    };
  }, [flipped, click, lift, reduceMotion]);

  const rotateY = useTransform([ry, click], ([a, b]: number[]) => a + b);
  const scale = useTransform([sc, lift], ([a, b]: number[]) => a * b);

  // Kartu cadangan memudar setelah 5 kartu selesai dibagikan
 const fade = useTransform(progress, (v) => (dealt ? 1 : 1 - seg(v, 0.7, 0.8)));
const dim = useTransform(progress, (v) => 0.45 * (1 - seg(v, 0.02, 0.3)));
const revealOpacity = useTransform(progress, (v) => seg(v, 0.42, 0.43));
const hintOpacity = useTransform(progress, (v) => seg(v, 0.74, 0.8));

  const L = layout;
  const front = FRONT_IMAGES[index];
  const reveal = REVEAL_IMAGES[index];

  const style = {
    x,
    y,
    rotateZ: rz,
    rotateX: rx,
    rotateY,
    scale,
    transformPerspective: 1400,
    transformStyle: "preserve-3d" as const,
  };

  const faces = (
    <>
      {/* Sisi depan: grafis di hero, lalu grafis kedua setelah dibalik */}
      <span
        className="absolute inset-0 block overflow-hidden rounded-2xl shadow-[0_18px_40px_rgba(0,0,0,0.5)]"
        style={faceStyle}
      >
        <Graphic
          src={front}
          alt=""
          tone={TONES[index % TONES.length]}
          label={`Graphic ${pad(index + 1)}`}
        />
        {dealt && (
          <motion.span
            style={{ opacity: revealOpacity }}
            className="absolute inset-0 block"
          >
            <Graphic
              src={reveal}
              alt={`Graphic design work ${index + 1}`}
              tone={TONES[(index + 2) % TONES.length]}
              label={`Reveal ${pad(index + 1)}`}
            />
          </motion.span>
        )}
        <motion.span
          style={{ opacity: dim }}
          className="pointer-events-none absolute inset-0 block bg-[#131114]"
        />
      </span>

      {/* Sisi belakang kartu */}
      <span
        className="absolute inset-0 flex items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#1A171C] shadow-[0_18px_40px_rgba(0,0,0,0.5)]"
        style={{ ...faceStyle, transform: "rotateY(180deg)" }}
      >
        <span className="absolute inset-2 rounded-xl border border-[#5F5D66]" />
        <span className="font-[family-name:var(--font-poppins)] text-[clamp(1.75rem,5vw,4.5rem)] font-semibold text-[#8E8C94]">
          I
         
        </span>
         {dealt && (
  <motion.span
    style={{ opacity: hintOpacity }}
    className="absolute inset-x-0 bottom-5 text-center font-[family-name:var(--font-poppins)] text-[9px] font-medium text-[#B4B2B9] md:text-xs"
  >
    Click to reveal
  </motion.span>
)}
      </span>
    </>
  );

  return (
    <div
      className="pointer-events-none absolute" 
      style={{
       zIndex: dealt ? (canFlip ? 300 - index : 100 - index) : 10 + index,
        width: `${L.w}vw`,
        aspectRatio: "3 / 4",
        left: `calc(50% - ${L.w / 2}vw)`,
        top: `calc(50% - ${(L.w * 2) / 3}vw)`,
      }}
    >
      <motion.div
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.2 + index * 0.07 }}
        className="h-full w-full"
      >
        <motion.div style={{ opacity: fade }} className="h-full w-full">
          {dealt ? (
            <motion.button
              type="button"
              disabled={!canFlip}
              aria-pressed={flipped}
              aria-label={`Flip card ${index + 1}`}
              onClick={onToggle}
              style={style}
              className="pointer-events-auto relative block h-full w-full cursor-pointer rounded-2xl p-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5f5f5] disabled:cursor-default">
              {faces}
            </motion.button>
          ) : (
            <motion.div
              aria-hidden="true"
              style={style}
              className="relative h-full w-full"
            >
              {faces}
            </motion.div>
          )}
        </motion.div>
      </motion.div>
    </div>
  );
}

/* ---------- Hero ---------- */

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const isMobile = useIsMobile();
  const layout = isMobile ? MOBILE : DESKTOP;

  // Hover interaktif hanya untuk perangkat dengan mouse (PC)
  const [canHover, setCanHover] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    setCanHover(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setCanHover(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Progres scroll di dalam section yang tinggi (kartu "menempel" di layar)
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const rawTime = useTime();
const time = useTransform(rawTime, (t) => t * 0.3); // makin kecil, makin lambat

  // Kartu baru bisa diklik setelah selesai dibagikan
  const [canFlip, setCanFlip] = useState(false);
  const [flipped, setFlipped] = useState<boolean[]>(
    Array(DEAL_COUNT).fill(false),
  );
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const ok = v > 0.8;
    setCanFlip((prev) => (prev === ok ? prev : ok));
    // Kalau scroll kembali ke atas, kartu yang terbuka ditutup lagi
    if (v < 0.6) {
      setFlipped((prev) => (prev.some(Boolean) ? prev.map(() => false) : prev));
    }
  });
  const toggle = (i: number) =>
    setFlipped((prev) => prev.map((v, idx) => (idx === i ? !v : v)));

  const textOpacity = useTransform(scrollYProgress, [0.03, 0.22], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 0.22], [0, -60]);
  const textVisibility = useTransform(scrollYProgress, (v) =>
  v < 0.22 ? "visible" : "hidden",
);
  const introOpacity = useTransform(scrollYProgress, [0.76, 0.88], [0, 1]);
  const introY = useTransform(scrollYProgress, [0.76, 0.88], [24, 0]);

  const scrollDown = () =>
    window.scrollBy({
      top: window.innerHeight * 1.2,
      behavior: reduceMotion ? "auto" : "smooth",
    });

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative h-[460vh] bg-[#131114]"
    >
      <div className="sticky top-0 h-screen overflow-hidden">
         <BlackHole />
        {/* Kartu grafis: melayang, menumpuk, lalu dibagikan */}
        {Array.from({ length: CARD_COUNT }, (_, i) => (
          <Card
            key={`${isMobile ? "m" : "d"}-${i}`}
            index={i}
            progress={scrollYProgress}
            time={time}
            layout={layout}
            reduceMotion={!!reduceMotion}
            canFlip={canFlip}
            flipped={i < DEAL_COUNT ? flipped[i] : false}
            onToggle={() => toggle(i)}
          />
        ))}

        {/* Teks hero (memudar saat mulai scroll) */}
        <motion.div
          style={{ opacity: textOpacity, y: textY, visibility: textVisibility }}
          className="absolute inset-0 z-[200] flex flex-col items-center justify-center px-4 pb-10 text-center"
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
              className="rounded-full border border-white/20 bg-[#131114] px-7 py-3.5 font-[family-name:var(--font-poppins)] text-sm font-semibold text-[#f5f5f5] transition-colors hover:bg-[#1A171C] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5f5f5]"
            >
              Contact Me
            </motion.a>
          </motion.div>

          {/* Petunjuk scroll */}
          <motion.button
            type="button"
            onClick={scrollDown}
            aria-label="Scroll down"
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
          </motion.button>
        </motion.div>

        {/* Perkenalan singkat di bawah kartu */}
        <motion.div
          style={{ opacity: introOpacity, y: introY }}
          className="pointer-events-none absolute inset-x-0 bottom-[9vh] z-[200] px-4 text-center"
        >
          <p className="mx-auto max-w-2xl font-[family-name:var(--font-poppins)] text-xl font-medium leading-snug tracking-tight text-[#f5f5f5] md:text-3xl">
            I&apos;m Ilham, a graphic designer who turns ideas into clear,
            lasting visuals.
          </p>
          <p className="mt-3 font-[family-name:var(--font-serif)] text-base italic text-[#939393] md:text-lg">
            I believe good design is quiet. It removes the noise so a message can be understood at a glance. My work leans on clean layouts, considered typography, and restrained color, so each project feels intentional rather than decorated..
          </p>
        </motion.div>
      </div>
    </section>
  );
}
"use client";

import { useEffect, useRef } from "react";

export default function BlackHole() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, frame = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const stars = Array.from({ length: 180 }, () => ({
      x: Math.random(), y: Math.random(), a: Math.random() * 0.6,
    }));
    // r = jarak dari pusat (kelipatan jari-jari black hole)
    const dust = Array.from({ length: 700 }, () => ({
      r: 1.35 + Math.random() ** 2 * 3.2,
      a: Math.random() * Math.PI * 2,
      len: 0.1 + Math.random() * 0.5,
    }));

    const draw = (t: number) => {
      const cx = w / 2, cy = h / 2;
      const R = Math.min(w, h) * 0.13;

      ctx.fillStyle = "#0b0a0d";
      ctx.fillRect(0, 0, w, h);

      for (const s of stars) {
        ctx.fillStyle = `rgba(245,245,245,${s.a})`;
        ctx.fillRect(s.x * w, s.y * h, 1.2, 1.2);
      }

      const disk = (front: boolean) => {
        for (const p of dust) {
          const a = (p.a + (t * 0.00025) / p.r ** 1.5) % (Math.PI * 2);
          if (a < Math.PI !== front) continue;
          const alpha = Math.max(0.05, 0.7 - p.r * 0.14);
          ctx.strokeStyle = `rgba(255,${Math.round(235 - p.r * 22)},${Math.round(215 - p.r * 25)},${alpha})`;
          ctx.beginPath();
          ctx.ellipse(cx, cy, R * p.r, R * p.r * 0.28, -0.18, a - p.len, a);
          ctx.stroke();
        }
      };

      disk(false); // bagian piringan di belakang

      const glow = ctx.createRadialGradient(cx, cy, R, cx, cy, R * 2.2);
      glow.addColorStop(0, "rgba(255,215,170,0.45)");
      glow.addColorStop(1, "rgba(255,215,170,0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fillStyle = "#000";
      ctx.fill();
      ctx.strokeStyle = "rgba(255,230,200,0.7)";
      ctx.stroke();

      disk(true); // bagian piringan di depan

      if (!still) frame = requestAnimationFrame(draw);
    };

    const onResize = () => {
      resize();
      if (still) draw(0);
    };

    resize();
    draw(0);
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-70"
    />
  );
}
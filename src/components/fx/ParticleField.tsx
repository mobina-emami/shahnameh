"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";

export type ParticleMode = "feathers" | "embers" | "dust";

type Props = {
  mode: ParticleMode;
  density?: number;
  className?: string;
};

type P = { x: number; y: number; vx: number; vy: number; r: number; rot: number; vr: number; life: number };

const PALETTE: Record<ParticleMode, string[]> = {
  feathers: ["#e3c588", "#c6a15b", "#e8dcc1"],
  embers: ["#d9622b", "#f0a04b", "#c6a15b"],
  dust: ["#c6a15b", "#77716a"],
};

/**
 * Atmospheric particles on a canvas: Simurgh feathers drifting down,
 * embers rising, or gold dust. Pauses off-screen; static when motion is reduced.
 */
export function ParticleField({ mode, density = 1, className }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0, h = 0, raf = 0, visible = true;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const colors = PALETTE[mode];
    const parts: P[] = [];

    const spawn = (anywhere: boolean): P => {
      const rising = mode === "embers";
      return {
        x: Math.random() * w,
        y: anywhere ? Math.random() * h : rising ? h + 10 : -20,
        vx: (Math.random() - 0.5) * (mode === "feathers" ? 0.4 : 0.25),
        vy: rising ? -(0.3 + Math.random() * 0.9) : mode === "feathers" ? 0.25 + Math.random() * 0.35 : (Math.random() - 0.5) * 0.15,
        r: mode === "feathers" ? 6 + Math.random() * 10 : 0.6 + Math.random() * 1.8,
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.01,
        life: Math.random(),
      };
    };

    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const target = Math.round(((w * h) / (mode === "feathers" ? 38000 : 9000)) * density);
      while (parts.length < target) parts.push(spawn(true));
      parts.length = target;
    };

    const drawFeather = (p: P, color: string) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.strokeStyle = color;
      ctx.lineWidth = 0.8;
      ctx.globalAlpha = 0.55;
      // rachis
      ctx.beginPath();
      ctx.moveTo(0, -p.r);
      ctx.quadraticCurveTo(p.r * 0.15, 0, 0, p.r);
      ctx.stroke();
      // vane: a slim leaf of barbs
      ctx.globalAlpha = 0.28;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(0, -p.r);
      ctx.bezierCurveTo(p.r * 0.45, -p.r * 0.4, p.r * 0.4, p.r * 0.5, 0, p.r * 0.8);
      ctx.bezierCurveTo(-p.r * 0.3, p.r * 0.4, -p.r * 0.35, -p.r * 0.5, 0, -p.r);
      ctx.fill();
      ctx.restore();
    };

    const frame = () => {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < parts.length; i++) {
        const p = parts[i];
        const color = colors[i % colors.length];
        if (!reduced) {
          p.life += 0.004;
          p.x += p.vx + Math.sin(p.life * 6 + i) * (mode === "feathers" ? 0.35 : 0.1);
          p.y += p.vy;
          p.rot += p.vr + (mode === "feathers" ? Math.sin(p.life * 4) * 0.004 : 0);
          if (p.y < -30 || p.y > h + 30 || p.x < -30 || p.x > w + 30) parts[i] = spawn(false);
        }
        if (mode === "feathers") drawFeather(p, color);
        else {
          ctx.globalAlpha = mode === "embers" ? 0.5 + 0.5 * Math.sin(p.life * 20 + i) : 0.35;
          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      if (!reduced && visible) raf = requestAnimationFrame(frame);
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(frame);
    });

    resize();
    io.observe(canvas);
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
    };
  }, [mode, density, reduced]);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}

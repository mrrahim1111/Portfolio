"use client";

import { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  r: number;
  alpha: number;
  speed: number;
  isCyan: boolean;
}

export function StarfieldBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let stars: Star[] = [];
    let animationFrameId = 0;

    const initStars = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      const count = Math.min(95, Math.floor((width * height) / 15000));
      stars = Array.from({ length: count }, (_, idx) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.4 + 0.4,
        alpha: Math.random() * 0.55 + 0.2,
        speed: Math.random() * 0.16 + 0.04,
        isCyan: idx % 3 === 0,
      }));
    };

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height);
      for (const star of stars) {
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
        ctx.fillStyle = star.isCyan
          ? `rgba(34, 211, 238, ${star.alpha})`
          : `rgba(224, 242, 254, ${star.alpha * 0.7})`;
        ctx.fill();

        if (!prefersReducedMotion) {
          star.y -= star.speed;
          if (star.y < -4) {
            star.y = height + 4;
            star.x = Math.random() * width;
          }
        }
      }

      if (!prefersReducedMotion) {
        animationFrameId = window.requestAnimationFrame(renderFrame);
      }
    };

    initStars();
    renderFrame();
    window.addEventListener("resize", initStars);

    return () => {
      window.removeEventListener("resize", initStars);
      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
      }
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 opacity-75"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -top-40 left-1/4 z-0 h-96 w-96 rounded-full bg-cyan-400/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-1/2 -right-32 z-0 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed bottom-0 left-1/3 z-0 h-80 w-80 rounded-full bg-sky-400/5 blur-3xl"
      />
    </>
  );
}

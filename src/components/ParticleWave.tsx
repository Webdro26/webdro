"use client";

import { useEffect, useRef } from "react";

export default function ParticleWave() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointer = useRef({ x: -1000, y: -1000, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    const context = canvas?.getContext("2d");

    if (!canvas || !host || !context) return;

    let width = 0;
    let height = 0;
    let frame = 0;
    let animationId = 0;
    let dpr = 1;
    let lastTime = 0;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const resize = () => {
      const bounds = host.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onPointerMove = (event: PointerEvent) => {
      const bounds = host.getBoundingClientRect();
      pointer.current.x = event.clientX - bounds.left;
      pointer.current.y = event.clientY - bounds.top;
      pointer.current.active = true;
    };

    const onPointerLeave = () => {
      pointer.current.active = false;
    };

    resize();

    const observer = new ResizeObserver(resize);
    observer.observe(host);

    host.addEventListener("pointermove", onPointerMove);
    host.addEventListener("pointerleave", onPointerLeave);

    const draw = (time: number) => {
      if (!reduceMotion && time - lastTime < 24) {
        animationId = requestAnimationFrame(draw);
        return;
      }

      lastTime = time;
      frame = reduceMotion ? 0 : time * 0.00045;
      context.clearRect(0, 0, width, height);

      const spacing = width < 700 ? 17 : 15;
      const columns = Math.ceil(width / spacing);
      const rows = Math.ceil(height / spacing);
      const mouse = pointer.current;

      for (let row = 0; row <= rows; row++) {
        for (let col = 0; col <= columns; col++) {
          const x = col * spacing;
          const baseY = height * 0.56 + row * spacing * 0.72;
          const waveA = Math.sin(x * 0.008 + frame * 2.1) * 24;
          const waveB =
            Math.sin(x * 0.0038 - frame * 1.45 + row * 0.045) * 31;
          const waveC = Math.cos(x * 0.012 + row * 0.06 + frame) * 8;
          let y = baseY + waveA + waveB + waveC;

          const dx = x - mouse.x;
          const dy = y - mouse.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (mouse.active && distance < 165) {
            const force = (1 - distance / 165) * 27;
            y += (dy / (distance || 1)) * force;
          }

          const fade = Math.max(
            0,
            Math.min(1, (y - height * 0.31) / (height * 0.47))
          );
          if (fade <= 0) continue;

          const pulse =
            (Math.sin(col * 0.22 + row * 0.31 + frame * 3) + 1) * 0.5;
          const isAccent =
            (col * 17 + row * 29) % 113 === 0 ||
            (mouse.active && distance < 78 && pulse > 0.62);
          const alpha = (0.12 + pulse * 0.28) * fade;
          const radius = isAccent ? 1.55 : 0.75 + pulse * 0.28;

          context.beginPath();
          context.arc(x, y, radius, 0, Math.PI * 2);
          context.fillStyle = isAccent
            ? `rgba(180, 181, 237, ${Math.min(0.95, alpha + 0.32)})`
            : `rgba(235, 235, 242, ${alpha})`;
          context.fill();
        }
      }

      animationId = requestAnimationFrame(draw);
    };

    animationId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animationId);
      observer.disconnect();
      host.removeEventListener("pointermove", onPointerMove);
      host.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="wd-hero-particles"
      aria-hidden="true"
    />
  );
}
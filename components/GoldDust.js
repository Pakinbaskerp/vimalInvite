"use client";

import { useEffect, useRef } from "react";
import { useWedding } from "@/lib/WeddingContext";

export default function GoldDust() {
  const canvasRef = useRef(null);
  const { reducedMotion, gateOpen } = useWedding();

  useEffect(() => {
    if (reducedMotion || !gateOpen) return undefined;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    let dW = 0;
    let dH = 0;
    let raf = 0;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      dW = window.innerWidth;
      dH = window.innerHeight;
      canvas.width = dW * dpr;
      canvas.height = dH * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize);

    const motes = Array.from({ length: 22 }, () => ({
      x: Math.random() * dW,
      y: Math.random() * dH,
      r: 0.9 + Math.random() * 2.2,
      vy: -0.18 - Math.random() * 0.35,
      vx: (Math.random() - 0.5) * 0.22,
      p: Math.random() * Math.PI * 2,
      gold: Math.random() > 0.3,
    }));

    function draw() {
      if (document.hidden) {
        raf = requestAnimationFrame(draw);
        return;
      }
      ctx.clearRect(0, 0, dW, dH);
      for (const m of motes) {
        m.x += m.vx;
        m.y += m.vy;
        m.p += 0.025;
        if (m.y < -12) {
          m.y = dH + 12;
          m.x = Math.random() * dW;
        }
        if (m.x < -12) m.x = dW + 12;
        if (m.x > dW + 12) m.x = -12;
        const a = 0.22 + 0.52 * (0.5 + 0.5 * Math.sin(m.p));
        ctx.fillStyle = m.gold ? `rgba(218,172,78,${a})` : `rgba(214,116,152,${a * 0.85})`;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    }
    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [reducedMotion, gateOpen]);

  return <canvas id="goldDust" ref={canvasRef} aria-hidden="true" />;
}

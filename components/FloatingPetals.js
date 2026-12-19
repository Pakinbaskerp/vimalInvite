"use client";

import { useEffect, useRef } from "react";
import { useWedding } from "@/lib/WeddingContext";

const PETAL_COLORS = ["#f6d4de", "#e5c9e8", "#fff5ee", "#d8b0c7", "#f0dec0"];

export default function FloatingPetals() {
  const layerRef = useRef(null);
  const { reducedMotion, gateOpen } = useWedding();

  useEffect(() => {
    if (!gateOpen || reducedMotion) return undefined;
    const layer = layerRef.current;
    if (!layer) return undefined;

    function spawnPetal() {
      if (document.hidden) return;
      const p = document.createElement("span");
      p.className = "falling-petal";
      const w = 9 + Math.random() * 11;
      p.style.width = w + "px";
      p.style.height = w * 1.25 + "px";
      p.style.left = Math.random() * 100 + "vw";
      p.style.background = PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)];
      p.style.setProperty("--drift", Math.random() * 120 - 60 + "px");
      p.style.setProperty("--rot", 260 + Math.random() * 340 + "deg");
      const dur = 8 + Math.random() * 7;
      p.style.animationDuration = dur + "s";
      layer.appendChild(p);
      setTimeout(() => p.remove(), dur * 1000 + 200);
    }

    const timer = setInterval(spawnPetal, 1100);
    return () => clearInterval(timer);
  }, [gateOpen, reducedMotion]);

  return <div id="petalsLayer" ref={layerRef} aria-hidden="true" />;
}

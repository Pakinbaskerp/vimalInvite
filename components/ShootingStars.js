"use client";

import { useEffect, useRef } from "react";
import { useWedding } from "@/lib/WeddingContext";

export default function ShootingStars() {
  const layerRef = useRef(null);
  const { reducedMotion, gateOpen } = useWedding();

  useEffect(() => {
    if (!gateOpen || reducedMotion) return undefined;
    const layer = layerRef.current;
    if (!layer) return undefined;

    let stopped = false;
    const timeouts = [];

    function spawnStar() {
      if (!document.hidden) {
        const s = document.createElement("span");
        s.className = "shooting-star";
        s.style.left = Math.random() * 70 + "vw";
        s.style.top = Math.random() * 45 + "vh";
        const angle = 14 + Math.random() * 14;
        const dist = 420 + Math.random() * 260;
        s.style.setProperty("--ang", angle + "deg");
        s.style.setProperty("--dist", dist + "px");
        const dur = 2.2 + Math.random() * 1.6;
        s.style.animationDuration = dur + "s";
        layer.appendChild(s);
        timeouts.push(setTimeout(() => s.remove(), dur * 1000 + 200));
      }
      if (!stopped) {
        timeouts.push(setTimeout(spawnStar, 900 + Math.random() * 700));
      }
    }

    // Kick off 3 overlapping streams so 2-3 stars are always in flight.
    timeouts.push(setTimeout(spawnStar, 100));
    timeouts.push(setTimeout(spawnStar, 700));
    timeouts.push(setTimeout(spawnStar, 1300));

    return () => {
      stopped = true;
      timeouts.forEach(clearTimeout);
    };
  }, [gateOpen, reducedMotion]);

  return <div id="starsLayer" ref={layerRef} aria-hidden="true" />;
}

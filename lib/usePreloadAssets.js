"use client";

import { useEffect, useState } from "react";

const CRITICAL_IMAGES = [
  "/images/floral-frame.jpg",
  "/images/hero-bg.jpg",
  "/images/theme-courtyard-bloom.png",
  "/images/couple-portrait.png",
];
// Note: hero-bg.jpg is the crisp foreground portrait, theme-courtyard-bloom.png
// is the blurred full-bleed backdrop behind it — both are above the fold.

const HARD_TIMEOUT_MS = 5000;
const PER_ASSET_TIMEOUT_MS = 4000;

function preloadImage(src) {
  return new Promise((resolve) => {
    const img = new window.Image();
    const done = () => resolve();
    img.onload = done;
    img.onerror = done;
    img.src = src;
    setTimeout(done, PER_ASSET_TIMEOUT_MS);
  });
}

function fontsReady() {
  if (typeof document === "undefined" || !document.fonts || !document.fonts.ready) {
    return Promise.resolve();
  }
  return Promise.race([
    document.fonts.ready,
    new Promise((resolve) => setTimeout(resolve, 1500)),
  ]);
}

/**
 * Preloads the real, de-duplicated image assets (a few hundred KB total,
 * instead of the ~6MB of inlined base64 the original page shipped) and
 * reports live progress so the loading screen never looks frozen. A hard
 * timeout guarantees we always move on, even on a very slow connection.
 */
export function usePreloadAssets() {
  const [loaded, setLoaded] = useState(0);
  const [total] = useState(CRITICAL_IMAGES.length + 1);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let settled = 0;

    const bump = () => {
      settled += 1;
      if (!cancelled) setLoaded(settled);
    };

    const tasks = [...CRITICAL_IMAGES.map((src) => preloadImage(src).then(bump)), fontsReady().then(bump)];

    const hardTimeout = new Promise((resolve) => setTimeout(resolve, HARD_TIMEOUT_MS));

    Promise.race([Promise.all(tasks), hardTimeout]).then(() => {
      if (!cancelled) setReady(true);
    });

    return () => {
      cancelled = true;
    };
  }, []);

  return { progress: total ? Math.min(loaded / total, 1) : 1, ready };
}

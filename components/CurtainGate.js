"use client";

import { useEffect, useRef, useState } from "react";
import confetti from "canvas-confetti";
import { useWedding } from "@/lib/WeddingContext";

const PULL_THRESHOLD = 42;

export default function CurtainGate() {
  const { reducedMotion, gateOpen, setGateOpen, audioRef } = useWedding();
  const [done, setDone] = useState(false);
  const [dragging, setDragging] = useState(false);

  const gateRef = useRef(null);
  const openBowBtnRef = useRef(null);
  const bowLoopLeft = useRef(null);
  const bowLoopRight = useRef(null);
  const bowTailLeft = useRef(null);
  const bowTailRight = useRef(null);
  const ribbonBandLeft = useRef(null);
  const ribbonBandRight = useRef(null);
  const beadSwag = useRef(null);
  const bowHalo = useRef(null);
  const sparkLayerRef = useRef(null);

  const pulling = useRef(false);
  const pullStart = useRef({ x: 0, y: 0 });
  const pullMoved = useRef(0);
  const lastSparkTime = useRef(0);

  function emitPullSpark(x, y) {
    if (reducedMotion) return;
    const now = performance.now();
    if (now - lastSparkTime.current < 38) return;
    lastSparkTime.current = now;
    const sp = document.createElement("span");
    sp.className = "pull-spark";
    sp.style.left = x + "px";
    sp.style.top = y + "px";
    sp.style.setProperty("--sx", (Math.random() - 0.5) * 44 + "px");
    sp.style.setProperty("--sy", -14 - Math.random() * 28 + "px");
    document.body.appendChild(sp);
    setTimeout(() => sp.remove(), 680);
  }

  function applyPullVisual(dx, dy) {
    const dist = Math.hypot(dx, dy);
    const p = Math.min(dist / PULL_THRESHOLD, 1.35);
    const pullDown = Math.max(0, dy);

    if (openBowBtnRef.current)
      openBowBtnRef.current.style.transform = `translate(${dx * 0.28}px, ${dy * 0.32}px) scale(${1 + p * 0.08})`;
    if (bowLoopLeft.current)
      bowLoopLeft.current.style.transform = `translateX(${-p * 18}px) rotate(${-p * 8}deg) scaleX(${1 - p * 0.08})`;
    if (bowLoopRight.current)
      bowLoopRight.current.style.transform = `translateX(${p * 18}px) rotate(${p * 8}deg) scaleX(${1 - p * 0.08})`;
    if (bowTailLeft.current)
      bowTailLeft.current.style.transform = `translate(${-p * 10}px, ${pullDown * 0.14}px) rotate(${p * 11}deg)`;
    if (bowTailRight.current)
      bowTailRight.current.style.transform = `translate(${p * 10}px, ${pullDown * 0.14}px) rotate(${-p * 11}deg)`;
    if (ribbonBandLeft.current) ribbonBandLeft.current.style.transform = `translate(${-p * 26}px, -50%)`;
    if (ribbonBandRight.current) ribbonBandRight.current.style.transform = `translate(${p * 26}px, -50%)`;
    if (beadSwag.current) beadSwag.current.style.transform = `translateY(${-20 + p * 12}%)`;
    if (bowHalo.current) {
      bowHalo.current.style.setProperty("--pull-scale", String(1 + p * 0.55));
      bowHalo.current.style.setProperty("--pull-glow", String(0.35 + p * 0.5));
    }
  }

  function resetPullVisual() {
    [openBowBtnRef, bowLoopLeft, bowLoopRight, bowTailLeft, bowTailRight, ribbonBandLeft, ribbonBandRight, beadSwag].forEach(
      (ref) => {
        if (ref.current) ref.current.style.transform = "";
      }
    );
    if (bowHalo.current) {
      bowHalo.current.style.setProperty("--pull-scale", "1");
      bowHalo.current.style.setProperty("--pull-glow", "0.35");
    }
  }

  function openCurtains() {
    if (gateOpen) return;
    setGateOpen(true);
    if (audioRef?.current) {
      audioRef.current.volume = 1;
      audioRef.current.play().catch(() => {});
    }
    if (!reducedMotion && typeof confetti === "function") {
      confetti({
        particleCount: 55,
        spread: 80,
        origin: { y: 0.45 },
        colors: ["#e8c9e8", "#f2b8c6", "#dfc080", "#ffffff", "#8f5578"],
      });
    }
    setTimeout(() => setDone(true), 1150);
  }

  function onPullStart(e) {
    if (gateOpen) return;
    pulling.current = true;
    pullMoved.current = 0;
    pullStart.current = { x: e.clientX, y: e.clientY };
    setDragging(true);
    try {
      openBowBtnRef.current?.setPointerCapture(e.pointerId);
    } catch (_) {}
    emitPullSpark(e.clientX, e.clientY);
  }

  function onPullMove(e) {
    if (!pulling.current || gateOpen) return;
    const dx = e.clientX - pullStart.current.x;
    const dy = e.clientY - pullStart.current.y;
    pullMoved.current = Math.max(pullMoved.current, Math.hypot(dx, dy));
    applyPullVisual(dx, dy);
    emitPullSpark(e.clientX, e.clientY);

    if (pullMoved.current >= PULL_THRESHOLD) {
      pulling.current = false;
      setDragging(false);
      resetPullVisual();
      openCurtains();
    }
  }

  function onPullEnd() {
    if (!pulling.current) return;
    pulling.current = false;
    setDragging(false);
    resetPullVisual();
    if (!gateOpen && pullMoved.current < 10) {
      openCurtains();
    }
  }

  useEffect(() => {
    function onKey(e) {
      if ((e.key === "Enter" || e.key === " ") && document.activeElement === openBowBtnRef.current) {
        e.preventDefault();
        openCurtains();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gateOpen]);

  if (done) return null;

  const classes = ["curtain-gate", gateOpen && "open", dragging && "dragging", done && "done"]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      ref={gateRef}
      className={classes}
      role="dialog"
      aria-modal="true"
      aria-label="Open Vimal and Ancy Christian Wedding Invitation"
    >
      <div className="curtain-panels" aria-hidden="true">
        <div className="curtain-half left">
          <div className="curtain-floral-top" />
          <div className="curtain-floral-bottom" />
        </div>
        <div className="curtain-half right">
          <div className="curtain-floral-top" />
          <div className="curtain-floral-bottom" />
        </div>
      </div>
      <div className="curtain-seam" aria-hidden="true" />

      <div className="gate-top">
        <div className="gate-blessing">With God&apos;s Grace &amp; Blessings</div>
        <div className="gate-names">
          <span className="script-name foil-wine">Vimal</span>
          <span className="amp">&amp;</span>
          <span className="script-name foil-orchid">Ancy</span>
        </div>
        <div className="gate-date">18 &amp; 20 January 2027</div>
      </div>

      <div className="ribbon-assembly">
        <div className="ribbon-band left" ref={ribbonBandLeft} aria-hidden="true" />
        <div className="ribbon-band right" ref={ribbonBandRight} aria-hidden="true" />

        <svg
          className="bead-swag"
          ref={beadSwag}
          viewBox="0 0 800 130"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0,18 Q185,104 380,22" fill="none" stroke="rgba(255,248,236,0.92)" strokeWidth="3.2" strokeDasharray="1 9" strokeLinecap="round" />
          <path d="M0,34 Q195,122 384,30" fill="none" stroke="rgba(229,193,114,0.92)" strokeWidth="2.2" strokeDasharray="1 11" strokeLinecap="round" />
          <path d="M0,46 Q180,82 374,26" fill="none" stroke="rgba(255,238,246,0.52)" strokeWidth="1.2" strokeDasharray="2 8" strokeLinecap="round" />
          <path d="M800,18 Q615,104 420,22" fill="none" stroke="rgba(255,248,236,0.92)" strokeWidth="3.2" strokeDasharray="1 9" strokeLinecap="round" />
          <path d="M800,34 Q605,122 416,30" fill="none" stroke="rgba(229,193,114,0.92)" strokeWidth="2.2" strokeDasharray="1 11" strokeLinecap="round" />
          <path d="M800,46 Q620,82 426,26" fill="none" stroke="rgba(255,238,246,0.52)" strokeWidth="1.2" strokeDasharray="2 8" strokeLinecap="round" />
        </svg>

        <div className="bow-halo" ref={bowHalo} aria-hidden="true" />

        <button
          ref={openBowBtnRef}
          className="bow-btn"
          type="button"
          aria-label="Pull the royal ribbon bow to open the wedding invitation"
          onPointerDown={onPullStart}
          onPointerMove={onPullMove}
          onPointerUp={onPullEnd}
          onPointerCancel={onPullEnd}
        >
          <svg className="bow-svg" viewBox="0 0 400 250" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="royalMain" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#b57499" />
                <stop offset="22%" stopColor="#894169" />
                <stop offset="56%" stopColor="#4e1c38" />
                <stop offset="84%" stopColor="#7c385e" />
                <stop offset="100%" stopColor="#3c132b" />
              </linearGradient>
              <linearGradient id="royalHighlight" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#cf92b5" />
                <stop offset="45%" stopColor="#874067" />
                <stop offset="100%" stopColor="#451631" />
              </linearGradient>
              <linearGradient id="royalDeep" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#491934" />
                <stop offset="100%" stopColor="#220917" />
              </linearGradient>
              <linearGradient id="royalGold" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#fff0c6" />
                <stop offset="32%" stopColor="#e5c070" />
                <stop offset="68%" stopColor="#b5883c" />
                <stop offset="100%" stopColor="#f3d898" />
              </linearGradient>
              <radialGradient id="pearlGrad" cx="35%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="65%" stopColor="#f3e9ec" />
                <stop offset="100%" stopColor="#cab5bd" />
              </radialGradient>
            </defs>

            <g id="bowTailLeft" ref={bowTailLeft}>
              <path d="M184 96 C168 144 142 188 106 232 L138 218 L150 238 C170 198 186 152 196 102 Z" fill="url(#royalMain)" stroke="url(#royalGold)" strokeWidth="1.8" strokeLinejoin="round" />
              <path d="M184 106 C168 148 146 186 118 220" stroke="rgba(255,232,190,0.42)" strokeWidth="1.4" strokeDasharray="3 5" fill="none" />
            </g>
            <g id="bowTailRight" ref={bowTailRight}>
              <path d="M216 96 C232 144 258 188 294 232 L262 218 L250 238 C230 198 214 152 204 102 Z" fill="url(#royalMain)" stroke="url(#royalGold)" strokeWidth="1.8" strokeLinejoin="round" />
              <path d="M216 106 C232 148 254 186 282 220" stroke="rgba(255,232,190,0.42)" strokeWidth="1.4" strokeDasharray="3 5" fill="none" />
            </g>

            <g id="bowLoopLeft" ref={bowLoopLeft}>
              <path d="M184 82 C126 24 44 10 26 52 C12 88 68 138 178 106 Z" fill="url(#royalDeep)" />
              <path d="M184 78 C132 14 40 8 24 48 C10 88 74 142 180 98 Z" fill="url(#royalMain)" stroke="url(#royalGold)" strokeWidth="2.1" />
              <path d="M182 82 C142 38 78 30 62 56 C52 74 88 104 176 92 Z" fill="url(#royalHighlight)" opacity="0.65" />
              <path d="M174 82 C132 54 78 52 60 72 C86 84 132 96 174 92" fill="rgba(28,8,20,0.48)" />
              <path d="M168 64 C122 28 66 22 46 44" stroke="rgba(255,240,248,0.52)" strokeWidth="3.6" strokeLinecap="round" />
              <path d="M158 72 C120 44 76 38 58 54" stroke="url(#royalGold)" strokeWidth="1" strokeDasharray="2 6" opacity="0.55" strokeLinecap="round" />
            </g>

            <g id="bowLoopRight" ref={bowLoopRight}>
              <path d="M216 82 C274 24 356 10 374 52 C388 88 332 138 222 106 Z" fill="url(#royalDeep)" />
              <path d="M216 78 C268 14 360 8 376 48 C390 88 326 142 220 98 Z" fill="url(#royalMain)" stroke="url(#royalGold)" strokeWidth="2.1" />
              <path d="M218 82 C258 38 322 30 338 56 C348 74 312 104 224 92 Z" fill="url(#royalHighlight)" opacity="0.65" />
              <path d="M226 82 C268 54 322 52 340 72 C314 84 268 96 226 92" fill="rgba(28,8,20,0.48)" />
              <path d="M232 64 C278 28 334 22 354 44" stroke="rgba(255,240,248,0.52)" strokeWidth="3.6" strokeLinecap="round" />
              <path d="M242 72 C280 44 324 38 342 54" stroke="url(#royalGold)" strokeWidth="1" strokeDasharray="2 6" opacity="0.55" strokeLinecap="round" />
            </g>

            <g id="bowKnot">
              <rect x="174" y="54" width="52" height="54" rx="18" fill="url(#royalMain)" stroke="url(#royalGold)" strokeWidth="2.2" />
              <path d="M182 66 Q200 78 218 66" stroke="rgba(255,242,248,0.48)" strokeWidth="2.4" strokeLinecap="round" />
              <path d="M182 94 Q200 84 218 94" stroke="rgba(28,8,20,0.42)" strokeWidth="2" strokeLinecap="round" />
              <circle cx="200" cy="81" r="6" fill="url(#royalGold)" opacity="0.9" />
              <circle cx="200" cy="81" r="3.4" fill="url(#pearlGrad)" />
            </g>
          </svg>
        </button>
      </div>
    </div>
  );
}

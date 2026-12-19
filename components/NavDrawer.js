"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useWedding } from "@/lib/WeddingContext";

const LINKS = [
  { href: "#home", label: "Home" },
  { href: "#invitation", label: "Our Invitation" },
  { href: "#savedate", label: "Save the Date" },
  { href: "#couple", label: "Couple Portrait" },
  { href: "#blessings", label: "Blessings Box" },
];

export default function NavDrawer() {
  const { gateOpen, musicPlaying, toggleMusic } = useWedding();
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        className={`fab left${musicPlaying ? " playing" : ""}`}
        type="button"
        aria-label={musicPlaying ? "Pause wedding song" : "Play wedding song"}
        onClick={toggleMusic}
        style={{ opacity: gateOpen ? 1 : 0, pointerEvents: gateOpen ? "auto" : "none" }}
      >
        {musicPlaying ? (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <rect x="6" y="5" width="4" height="14" rx="1" />
            <rect x="14" y="5" width="4" height="14" rx="1" />
          </svg>
        ) : (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M8 5v14l11-7z" />
          </svg>
        )}
      </button>

      <button
        className="fab right"
        type="button"
        aria-label="Open navigation menu"
        aria-expanded={open}
        aria-controls="navDrawer"
        onClick={() => setOpen((o) => !o)}
        style={{ opacity: gateOpen ? 1 : 0, pointerEvents: gateOpen ? "auto" : "none" }}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <line x1="4" y1="7" x2="20" y2="7" />
          <line x1="4" y1="12" x2="20" y2="12" />
          <line x1="4" y1="17" x2="20" y2="17" />
        </svg>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="nav-drawer"
            id="navDrawer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="nav-drawer-backdrop" onClick={() => setOpen(false)} />
            <motion.nav
              className="nav-drawer-sheet"
              aria-label="Invitation sections"
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
            >
              {LINKS.map((l) => (
                <a href={l.href} key={l.href} onClick={() => setOpen(false)}>
                  {l.label}
                </a>
              ))}
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

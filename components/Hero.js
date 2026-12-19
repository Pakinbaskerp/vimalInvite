"use client";

import { motion } from "framer-motion";
import { useWedding } from "@/lib/WeddingContext";

const container = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};
const item = {
  hidden: { opacity: 0, y: 22 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  const { gateOpen } = useWedding();

  return (
    <section className={`hero${gateOpen ? " revealed" : ""}`} id="home" aria-label="Wedding Celebration Hero">
      <motion.div
        className="hero-bg"
        aria-hidden="true"
        initial={{ scale: 1.06 }}
        animate={{ scale: gateOpen ? 1 : 1.06 }}
        transition={{ duration: 2.4, ease: [0.16, 1, 0.3, 1] }}
      />
      <div className="hero-scrim" aria-hidden="true" />
      <div className="hero-floral-fg left" aria-hidden="true" />
      <div className="hero-floral-fg right" aria-hidden="true" />

      <motion.div
        className="hero-content"
        variants={container}
        initial="hidden"
        animate={gateOpen ? "shown" : "hidden"}
      >
        <motion.div variants={item} className="hero-cross" aria-hidden="true">
          <svg width="26" height="32" viewBox="0 0 26 32" fill="none">
            <path d="M13 2V30M4 11H22" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="13" cy="11" r="3.4" stroke="currentColor" strokeWidth="1.2" fill="rgba(255,250,242,0.8)" />
          </svg>
        </motion.div>
        <motion.div variants={item} className="hero-verse">
          &ldquo;This is from the Lord.&rdquo; <span>GENESIS 24:50</span>
        </motion.div>
        <motion.h1 variants={item} className="hero-names">
          <span className="first foil-wine">
            Vima<span className="vimal-l">l</span>
          </span>
          <span className="mid">&amp;</span>
          <span className="second foil-orchid">Ancy</span>
        </motion.h1>
        <motion.div variants={item} className="hero-date">
          18 &amp; 20 JANUARY 2027
        </motion.div>
        <motion.div variants={item} className="hero-sub">
          A Holy Union, Blessed by God
        </motion.div>
      </motion.div>

      <motion.a
        href="#invitation"
        className="scroll-cue"
        initial={{ opacity: 0 }}
        animate={{ opacity: gateOpen ? 1 : 0 }}
        transition={{ delay: 1.1, duration: 0.6 }}
      >
        <span>Scroll</span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </motion.a>
    </section>
  );
}

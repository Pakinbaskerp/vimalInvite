"use client";

import Image from "next/image";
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
const frameItem = {
  hidden: { opacity: 0, scale: 0.9, y: 18 },
  shown: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  const { gateOpen } = useWedding();

  return (
    <section className={`hero${gateOpen ? " revealed" : ""}`} id="home" aria-label="Wedding Celebration Hero">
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
          <span className="first foil-wine">Vimal</span>
          <span className="mid">&amp;</span>
          <span className="second foil-orchid">Ancy</span>
        </motion.h1>

        <motion.div
          className="hero-portrait-frame"
          variants={frameItem}
          whileHover={{ scale: 1.02, rotate: -0.4 }}
        >
          <Image
            src="/images/hero-couple.png"
            alt="Vimal and Ancy's Happy Wedding portrait"
            fill
            sizes="(max-width: 600px) 70vw, 400px"
            style={{ objectFit: "cover" }}
            priority
          />
        </motion.div>

        <motion.div variants={item} className="hero-date">
          18 &amp; 20 JANUARY 2027
        </motion.div>
        <motion.div variants={item} className="hero-sub">
          A Holy Union, Blessed by God
        </motion.div>
      </motion.div>
    </section>
  );
}

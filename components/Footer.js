"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer>
      <div className="divider-cross" aria-hidden="true">
        &#10013;
      </div>
      <div className="section-kicker">With grateful hearts</div>
      <motion.div
        className="footer-sign"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        With Love, Vimal &amp; Ancy
      </motion.div>
      <p className="footer-note">
        Your presence and prayers are our greatest blessing as we begin our new chapter together in Christ.
      </p>
      <p style={{ font: "600 10px var(--font-display)", letterSpacing: ".2em", color: "var(--mauve)" }}>
        18 &amp; 20 JANUARY 2027
      </p>
    </footer>
  );
}

"use client";

import { motion } from "framer-motion";

export default function LoadingScreen({ progress }) {
  return (
    <motion.div
      className="loading-screen"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.6, ease: "easeInOut" } }}
    >
      <motion.div
        className="loading-monogram"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <span className="loading-ring" aria-hidden="true" />
        V<span className="mono-amp">&amp;</span>A
      </motion.div>
      <div className="loading-label">Weaving the invitation</div>
      <div className="loading-bar-track">
        <motion.div
          className="loading-bar-fill"
          animate={{ width: `${Math.round(progress * 100)}%` }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        />
      </div>
    </motion.div>
  );
}

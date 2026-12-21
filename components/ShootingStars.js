"use client";

import { motion } from "framer-motion";
import { useWedding } from "@/lib/WeddingContext";

const PATH_LEFT = ["8vw", "78vw", "62vw", "92vw", "48vw", "15vw", "4vw", "35vw", "8vw"];
const PATH_TOP = ["12vh", "8vh", "38vh", "62vh", "88vh", "68vh", "40vh", "22vh", "12vh"];

export default function ShootingStars() {
  const { reducedMotion, gateOpen } = useWedding();

  if (!gateOpen || reducedMotion) return null;

  return (
    <div className="roaming-star-layer" aria-hidden="true">
      <motion.div
        className="roaming-star"
        animate={{
          left: PATH_LEFT,
          top: PATH_TOP,
          scale: [1, 1.3, 0.9, 1.25, 1, 1.3, 0.95, 1.1, 1],
        }}
        transition={{
          duration: 28,
          ease: "linear",
          repeat: Infinity,
          repeatType: "loop",
        }}
      >
        <span className="roaming-star-twinkle" />
      </motion.div>
    </div>
  );
}

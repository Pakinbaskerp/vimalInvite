"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useWedding } from "@/lib/WeddingContext";

export default function Toast() {
  const { toast } = useWedding();

  return (
    <AnimatePresence>
      {toast.visible && (
        <motion.div
          className="toast"
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 16, x: "-50%" }}
          animate={{ opacity: 1, y: 0, x: "-50%" }}
          exit={{ opacity: 0, y: 16, x: "-50%" }}
          transition={{ duration: 0.25, ease: "easeOut" }}
        >
          {toast.message}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

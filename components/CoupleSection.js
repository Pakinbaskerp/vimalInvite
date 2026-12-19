"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { COUPLE } from "@/lib/weddingData";

export default function CoupleSection() {
  return (
    <section className="section couple-section" id="couple">
      <div className="section-inner">
        <motion.div
          className="section-kicker"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
        >
          Blessed union
        </motion.div>
        <motion.h2
          className="section-heading"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="italic-part">Two hearts,</span>
          <span className="main-part">one faith</span>
        </motion.h2>
        <motion.div
          className="cameo-wrap"
          initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ scale: 1.02, rotate: 0.6 }}
        >
          <div className="cameo-frame">
            <Image
              src="/images/couple-photo.jpg"
              alt="Vimal and Ancy smiling together"
              fill
              sizes="(max-width: 600px) 90vw, 340px"
              style={{ objectFit: "cover", objectPosition: "center 18%" }}
            />
          </div>
          <div className="cameo-caption">
            <div className="cameo-names">
              {COUPLE.groom} &amp; {COUPLE.bride}
            </div>
            <div className="cameo-note">
              {COUPLE.groomFull} &nbsp;&#10013;&nbsp; {COUPLE.brideFull}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

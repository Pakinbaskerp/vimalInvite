"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { COUPLE } from "@/lib/weddingData";

export default function CoupleSection() {
  return (
    <section className="section couple-section" id="couple">
      <div className="section-bg-art" aria-hidden="true">
        <Image
          src="/images/theme-courtyard-embrace.png"
          alt=""
          fill
          sizes="100vw"
          quality={55}
          style={{ objectFit: "cover", objectPosition: "center 30%" }}
        />
      </div>
      <div className="section-bg-scrim" aria-hidden="true" />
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
          <div className="cameo-frame-ring">
            <div className="cameo-frame">
              <Image
                src="/images/couple-portrait.png"
                alt="Vimal and Ancy smiling together"
                fill
                sizes="(max-width: 600px) 90vw, 340px"
                style={{ objectFit: "cover", objectPosition: "center 15%" }}
              />
            </div>
            <svg className="cameo-sparkle" style={{ top: "4%", left: "10%", animationDelay: "0s" }} width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 0l2.2 7.8L22 10l-7.8 2.2L12 20l-2.2-7.8L2 10l7.8-2.2z" />
            </svg>
            <svg className="cameo-sparkle" style={{ top: "14%", right: "6%", animationDelay: "0.9s" }} width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 0l2.2 7.8L22 10l-7.8 2.2L12 20l-2.2-7.8L2 10l7.8-2.2z" />
            </svg>
            <svg className="cameo-sparkle" style={{ bottom: "8%", left: "4%", animationDelay: "1.6s" }} width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 0l2.2 7.8L22 10l-7.8 2.2L12 20l-2.2-7.8L2 10l7.8-2.2z" />
            </svg>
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

"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { COUPLE } from "@/lib/weddingData";

export default function InvitationCard() {
  const [opened, setOpened] = useState(false);
  const autoOpened = useRef(false);
  const bookletRef = useRef(null);
  const inView = useInView(bookletRef, { amount: 0.45, once: true });

  useEffect(() => {
    if (inView && !autoOpened.current) {
      autoOpened.current = true;
      const t = setTimeout(() => setOpened(true), 520);
      return () => clearTimeout(t);
    }
    return undefined;
  }, [inView]);

  function toggle() {
    setOpened((o) => !o);
  }

  return (
    <section className="section invite-section" id="invitation">
      <div className="section-inner">
        <motion.h2
          className="section-heading"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="italic-part">Our</span>
          <span className="main-part">invitation</span>
        </motion.h2>

        <motion.div
          className="booklet-stage"
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div
            className={`booklet${opened ? " opened" : ""}`}
            id="inviteBooklet"
            ref={bookletRef}
            role="button"
            tabIndex={0}
            aria-label="Toggle folding wedding invitation card"
            aria-expanded={opened}
            onClick={toggle}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                toggle();
              }
            }}
          >
            <div className="booklet-inside">
              <div>
                <div style={{ color: "var(--gold)", fontSize: 20, lineHeight: 1 }}>&#10013;</div>
                <div className="invite-salutation">Dear family and friends,</div>
              </div>
              <p className="invite-body">
                By the grace of Almighty God and with the love and blessings of our families, we joyfully
                invite you to witness and celebrate the holy matrimony of our lives.
              </p>
              <div className="invite-couple-box">
                <div className="invite-person">
                  <span className="p-script">{COUPLE.groom}</span>
                  <span className="p-full">{COUPLE.groomFull}</span>
                </div>
                <div className="invite-amp-cross">
                  <span style={{ fontSize: 12, lineHeight: 1 }}>&#10013;</span>
                  <span>&amp;</span>
                </div>
                <div className="invite-person">
                  <span className="p-script">{COUPLE.bride}</span>
                  <span className="p-full">{COUPLE.brideFull}</span>
                </div>
              </div>
              <p className="invite-verse">
                &ldquo;This is from the Lord.&rdquo;
                <b>GENESIS 24:50</b>
              </p>
              <div className="invite-signoff">
                With love &amp; prayers,
                <strong>Both our families</strong>
              </div>
            </div>

            <div className="booklet-cover">
              <div className="cover-front">
                <div className="cover-inner-frame">
                  <span className="cover-top-label">Holy Matrimony</span>
                  <div className="wax-seal">
                    <span className="seal-cross">&#10013;</span>
                    <span className="seal-mono">V<span className="mono-amp">&amp;</span>A</span>
                  </div>
                </div>
              </div>
              <div className="cover-back" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

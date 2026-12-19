"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import confetti from "canvas-confetti";
import Image from "next/image";
import { useWedding } from "@/lib/WeddingContext";

const WISHES_KEY = "vimal_ancy_christian_wishes";

export default function BlessingsSection() {
  const { reducedMotion, showToast } = useWedding();
  const [wishes, setWishes] = useState([]);
  const [name, setName] = useState("");
  const [msg, setMsg] = useState("");
  const [feedback, setFeedback] = useState("");
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    try {
      const raw = JSON.parse(localStorage.getItem(WISHES_KEY) || "null");
      if (Array.isArray(raw)) setWishes(raw);
    } catch (_) {}
  }, []);

  useEffect(() => {
    if (!feedback) return undefined;
    const t = setTimeout(() => setFeedback(""), 3600);
    return () => clearTimeout(t);
  }, [feedback]);

  useEffect(() => {
    if (!modalOpen) return undefined;
    function onKey(e) {
      if (e.key === "Escape") setModalOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [modalOpen]);

  function submitWish() {
    const trimmedMsg = msg.trim();
    if (!trimmedMsg) {
      showToast("Please write a prayer or wish first");
      return;
    }
    const trimmedName = name.trim() || "A Loving Guest";
    const date = new Date().toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
    const next = [{ name: trimmedName, msg: trimmedMsg, date }, ...wishes];
    setWishes(next);
    try {
      localStorage.setItem(WISHES_KEY, JSON.stringify(next));
    } catch (_) {}
    setName("");
    setMsg("");
    setFeedback("Your blessing has been saved with love \u271d");
    if (!reducedMotion && typeof confetti === "function") {
      confetti({ particleCount: 45, spread: 70, origin: { y: 0.72 }, colors: ["#e8c9e8", "#f2b8c6", "#dfc080", "#ffffff"] });
    }
  }

  return (
    <section className="section wishes-section" id="blessings">
      <div className="section-bg-art" aria-hidden="true">
        <Image
          src="/images/theme-courtyard-floral.png"
          alt=""
          fill
          sizes="100vw"
          quality={55}
          style={{ objectFit: "cover", objectPosition: "center 25%" }}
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
          Blessings &amp; Prayers
        </motion.div>
        <motion.h2
          className="section-heading"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="italic-part">Leave a</span>
          <span className="main-part">prayer &amp; wish</span>
        </motion.h2>

        <motion.div
          className="stationery-card wish-card"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="form-field">
            <label htmlFor="wishName">Your Name</label>
            <input
              id="wishName"
              type="text"
              placeholder="Enter your name"
              maxLength={60}
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="form-field" style={{ marginBottom: 4 }}>
            <label htmlFor="wishMsg">Your Blessing, Verse, or Prayer</label>
            <div className="wish-row">
              <input
                id="wishMsg"
                type="text"
                placeholder="Write a warm blessing for Vimal & Ancy..."
                maxLength={200}
                value={msg}
                onChange={(e) => setMsg(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") submitWish();
                }}
              />
              <button className="pill-btn primary" type="button" onClick={submitWish}>
                Send Blessing
              </button>
            </div>
          </div>
          <AnimatePresence mode="wait">
            {feedback && (
              <motion.div
                className="wish-feedback"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                key={feedback}
              >
                {feedback}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        <motion.button
          className="blessing-box-trigger"
          type="button"
          aria-haspopup="dialog"
          onClick={() => setModalOpen(true)}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div className="bb-icon" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 12v10H4V12" />
              <path d="M2 7h20v5H2z" />
              <path d="M12 22V7" />
              <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" />
              <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" />
            </svg>
          </div>
          <div className="bb-text">
            <div className="bb-title">Blessings Box</div>
            <div className="bb-sub">Tap to view all saved prayers &amp; wishes</div>
          </div>
          <span className="bb-count">{wishes.length === 1 ? "1 Saved" : `${wishes.length} Saved`}</span>
        </motion.button>
      </div>

      <AnimatePresence>
        {modalOpen && (
          <motion.div
            className="modal-overlay"
            role="dialog"
            aria-modal="true"
            aria-labelledby="blessingModalTitle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="modal-backdrop"
              onClick={() => setModalOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            <motion.div
              className="modal-card"
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="modal-head">
                <div>
                  <div className="section-kicker" style={{ marginBottom: 2 }}>
                    Saved Prayers &amp; Wishes
                  </div>
                  <h3 id="blessingModalTitle" style={{ font: "600 22px var(--font-serif)", color: "var(--plum-dark)" }}>
                    Blessings Box
                  </h3>
                </div>
                <button className="modal-close" type="button" aria-label="Close blessings box" onClick={() => setModalOpen(false)}>
                  &times;
                </button>
              </div>
              <div className="modal-meta">
                {wishes.length === 0
                  ? "No blessings saved yet"
                  : wishes.length === 1
                  ? "1 blessing saved in the box"
                  : `${wishes.length} blessings saved in the box`}
              </div>
              <div className="modal-list">
                {wishes.length === 0 ? (
                  <div className="wish-empty">No blessings yet. Share a prayer or warm wish above to fill this box.</div>
                ) : (
                  wishes.map((w, i) => (
                    <div className="wish-entry" key={i}>
                      <div className="wish-entry-top">
                        <div className="wish-entry-name">{w.name || "A Loving Guest"}</div>
                        {w.date && <div className="wish-entry-date">{w.date}</div>}
                      </div>
                      <p className="wish-entry-msg">&ldquo;{w.msg}&rdquo;</p>
                    </div>
                  ))
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

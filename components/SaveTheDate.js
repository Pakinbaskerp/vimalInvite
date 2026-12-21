"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { calData, buildGoogleCalUrl, downloadICS, DAYS_IN_MONTH, LEADING_EMPTY_DAYS, DOWS } from "@/lib/weddingData";
import { useWedding } from "@/lib/WeddingContext";

const UNITS = ["Days", "Hrs", "Min", "Sec"];

function HeartRing({ locked }) {
  return (
    <motion.svg
      className={`heart-ring${locked ? " locked" : ""}`}
      viewBox="0 0 44 44"
      aria-hidden="true"
      layoutId="heart-marker"
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ layout: { type: "spring", stiffness: 260, damping: 24 }, opacity: { duration: 0.3 }, scale: { duration: 0.3 } }}
    >
      <path d="M22 36 C22 36 7 26.5 7 15.5 C7 10.5 11 7 15.5 7 C18.5 7 20.8 8.6 22 11 C23.2 8.6 25.5 7 28.5 7 C33 7 37 10.5 37 15.5 C37 26.5 22 36 22 36 Z" />
    </motion.svg>
  );
}

function useCountdown(iso) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const diff = new Date(iso).getTime() - now;
  if (diff <= 0) return { over: true };
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff % 86400000) / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);
  return { over: false, vals: [d, h, m, s] };
}

export default function SaveTheDate() {
  const { showToast } = useWedding();
  const [activeEvent, setActiveEvent] = useState("wedding");
  const [revealed, setRevealed] = useState(false);
  const [locked, setLocked] = useState(false);
  const gridRef = useRef(null);
  const inView = useInView(gridRef, { amount: 0.45, once: true });

  useEffect(() => {
    if (inView) {
      setLocked(false);
      const t = setTimeout(() => {
        setRevealed(true);
        setLocked(true);
      }, 350);
      return () => clearTimeout(t);
    }
    return undefined;
  }, [inView]);

  const info = calData[activeEvent];
  const countdown = useCountdown(info.iso);

  const cells = useMemo(() => {
    const out = [];
    for (let i = 0; i < LEADING_EMPTY_DAYS; i++) out.push({ empty: true, key: `e${i}` });
    for (let day = 1; day <= DAYS_IN_MONTH; day++) {
      out.push({ day, key: `d${day}` });
    }
    return out;
  }, []);

  function switchEvent(key) {
    if (key === activeEvent) return;
    setLocked(false);
    setActiveEvent(key);
    setTimeout(() => setLocked(true), 500);
  }

  function handleAddToCalendar() {
    downloadICS(info);
    showToast(`Saved ${info.file} to your device`);
  }

  return (
    <section className="section savedate-section" id="savedate">
      <div className="section-bg-art savedate-bg-art" aria-hidden="true">
        <Image
          src="/images/theme-courtyard-floral.png"
          alt=""
          fill
          sizes="100vw"
          quality={55}
          style={{ objectFit: "cover", objectPosition: "center 30%" }}
        />
      </div>
      <div className="section-bg-scrim" aria-hidden="true" />
      <div className="section-inner">
        <motion.h2
          className="section-heading"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="italic-part">Save the</span>
          <span className="main-part">date</span>
        </motion.h2>

        <div className="arch-card-wrap">
          <div className="arch-floral-band" aria-hidden="true" />
          <div className="arch-card">
            <div className="arch-card-photo" aria-hidden="true" />
            <div className="arch-seal-pill">V<span className="mono-amp">&amp;</span>A</div>
            <div className="arch-card-content">

            <div className="cal-tabs" role="tablist" aria-label="Select celebration date">
              <button
                className={`cal-tab${activeEvent === "wedding" ? " active" : ""}`}
                type="button"
                role="tab"
                aria-selected={activeEvent === "wedding"}
                onClick={() => switchEvent("wedding")}
              >
                Wedding &middot; 18
              </button>
              <button
                className={`cal-tab${activeEvent === "reception" ? " active" : ""}`}
                type="button"
                role="tab"
                aria-selected={activeEvent === "reception"}
                onClick={() => switchEvent("reception")}
              >
                Reception &middot; 20
              </button>
            </div>

            <div className="cal-month-title">
              <span className="month">January</span>
              <span className="year">2027</span>
            </div>

            <div className="cal-grid" ref={gridRef} aria-label="January 2027 Calendar">
              {DOWS.map((d) => (
                <div className="cal-dow" key={d}>
                  {d}
                </div>
              ))}
              {cells.map((cell) => {
                if (cell.empty) return <div className="cal-day empty" key={cell.key} />;
                const isMarked = cell.day === info.day;
                const isSecondary = cell.day === info.other;
                return (
                  <div
                    className={`cal-day${isMarked ? " marked" : ""}${isSecondary ? " secondary" : ""}`}
                    key={cell.key}
                    title={isSecondary ? (activeEvent === "wedding" ? "Reception Day" : "Wedding Day") : undefined}
                  >
                    {isMarked && revealed && <HeartRing locked={locked} />}
                    <span>{cell.day}</span>
                  </div>
                );
              })}
            </div>

            <div className="cal-selected-label">{info.label}</div>
            <div className="cal-selected-sub">{info.sub}</div>
            <p className="cal-venue-address">{info.address}</p>

            <div className="cal-joined-actions" aria-label="Add to calendar and view location">
              <div className="cal-actions-row">
                <button className="pill-btn primary" type="button" onClick={handleAddToCalendar}>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
                  </svg>
                  Add to Calendar
                </button>
                <a className="pill-btn cal-location-btn" target="_blank" rel="noopener noreferrer" href={info.mapUrl}>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  View Location &#8599;
                </a>
              </div>
            </div>

            <div className="cal-countdown" aria-label="Countdown to selected celebration">
              <div className="cal-countdown-label">{info.countdownLabel}</div>
              <div className="cal-countdown-headline" aria-live="polite">
                <span className="cal-countdown-dot" aria-hidden="true" />
                <span>
                  {countdown.over
                    ? "It\u2019s Celebration Day!"
                    : `${countdown.vals[0]} ${countdown.vals[0] === 1 ? "Day" : "Days"}, ${countdown.vals[1]} ${
                        countdown.vals[1] === 1 ? "Hour" : "Hours"
                      } to go`}
                </span>
              </div>
              <div className="timer-grid" aria-live="polite">
                {countdown.over ? (
                  <div className="timer-unit" style={{ gridColumn: "1/-1" }}>
                    <b>Today!</b>
                    <span>Celebration Day</span>
                  </div>
                ) : (
                  countdown.vals.map((v, i) => (
                    <div className="timer-unit" key={UNITS[i]}>
                      <AnimatePresence mode="popLayout" initial={false}>
                        <motion.b
                          key={v}
                          initial={{ y: -8, opacity: 0.4 }}
                          animate={{ y: 0, opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.35, ease: [0.22, 1.2, 0.36, 1] }}
                        >
                          {String(v).padStart(2, "0")}
                        </motion.b>
                      </AnimatePresence>
                      <span>{UNITS[i]}</span>
                    </div>
                  ))
                )}
              </div>
            </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

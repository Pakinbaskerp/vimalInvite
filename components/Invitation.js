"use client";

import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { WeddingProvider, useWedding } from "@/lib/WeddingContext";
import { usePreloadAssets } from "@/lib/usePreloadAssets";
import LoadingScreen from "./LoadingScreen";
import CurtainGate from "./CurtainGate";
import Hero from "./Hero";
import InvitationCard from "./InvitationCard";
import SaveTheDate from "./SaveTheDate";
import CoupleSection from "./CoupleSection";
import BlessingsSection from "./BlessingsSection";
import Footer from "./Footer";
import FloatingPetals from "./FloatingPetals";
import GoldDust from "./GoldDust";
import ShootingStars from "./ShootingStars";
import NavDrawer from "./NavDrawer";
import AudioManager from "./AudioManager";
import Toast from "./Toast";

function BodyScrollLock() {
  const { gateOpen } = useWedding();
  useEffect(() => {
    document.body.classList.toggle("locked", !gateOpen);
    document.body.classList.toggle("revealed", gateOpen);
  }, [gateOpen]);
  return null;
}

function InvitationInner() {
  return (
    <>
      <BodyScrollLock />
      <AudioManager />
      <FloatingPetals />
      <GoldDust />
      <ShootingStars />
      <CurtainGate />

      <main>
        <Hero />
        <InvitationCard />
        <SaveTheDate />
        <CoupleSection />
        <BlessingsSection />
        <Footer />
      </main>

      <NavDrawer />
      <Toast />
    </>
  );
}

export default function Invitation() {
  const [reducedMotion, setReducedMotion] = useState(false);
  const { progress, ready } = usePreloadAssets();

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
  }, []);

  return (
    <WeddingProvider reducedMotion={reducedMotion}>
      <AnimatePresence>{!ready && <LoadingScreen progress={progress} />}</AnimatePresence>
      {ready && <InvitationInner />}
    </WeddingProvider>
  );
}

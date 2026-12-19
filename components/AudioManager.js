"use client";

import { useEffect } from "react";
import { useWedding } from "@/lib/WeddingContext";

export default function AudioManager() {
  const { gateOpen, audioRef, setMusicPlaying } = useWedding();

  useEffect(() => {
    if (gateOpen && audioRef.current) {
      audioRef.current.play().catch(() => {});
    }
  }, [gateOpen, audioRef]);

  return (
    <audio
      ref={audioRef}
      id="bgAudio"
      loop
      preload="none"
      src="/audio/wedding-song.mp3"
      onPlay={() => setMusicPlaying(true)}
      onPause={() => setMusicPlaying(false)}
    />
  );
}

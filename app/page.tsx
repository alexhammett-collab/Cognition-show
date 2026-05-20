"use client";
import { useEffect, useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  HeroSlide, WhatIsDevinSlide, CapabilitiesSlide, UseCasesSlide,
  AutoTriageSlide, CustomersSlide, ImpactSlide, CTASlide,
} from "@/components/Slides";

const slides = [HeroSlide, WhatIsDevinSlide, CapabilitiesSlide, UseCasesSlide, AutoTriageSlide, CustomersSlide, ImpactSlide, CTASlide];
const DURATIONS = [9000, 9000, 11000, 12000, 12000, 10000, 9000, 9000];

export default function Page() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(() => setI((p) => (p + 1) % slides.length), []);
  const prev = useCallback(() => setI((p) => (p - 1 + slides.length) % slides.length), []);

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(next, DURATIONS[i]);
    return () => clearTimeout(t);
  }, [i, paused, next]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") next();
      else if (e.key === "ArrowLeft") prev();
      else if (e.key === " ") { e.preventDefault(); setPaused((p) => !p); }
      else if (e.key === "f" || e.key === "F") document.documentElement.requestFullscreen?.();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [next, prev]);

  const Slide = slides[i];

  return (
    <main className="fixed inset-0 w-screen h-screen bg-bg overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={i}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <Slide />
        </motion.div>
      </AnimatePresence>

      {/* Progress bar */}
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-black/5 z-50">
        <motion.div
          key={`${i}-${paused}`}
          className="h-full bg-accent"
          initial={{ width: "0%" }}
          animate={{ width: paused ? "0%" : "100%" }}
          transition={{ duration: paused ? 0 : DURATIONS[i] / 1000, ease: "linear" }}
        />
      </div>

      {/* Slide dots */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-2 z-50">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setI(idx)}
            className={`h-1.5 rounded-full transition-all ${idx === i ? "w-7 bg-accent" : "w-1.5 bg-black/15 hover:bg-black/40"}`}
            aria-label={`Slide ${idx + 1}`}
          />
        ))}
      </div>
    </main>
  );
}

"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Wind, ArrowLeft, Heart } from "lucide-react";
import Link from "next/link";

type Phase = "inhale" | "hold" | "exhale";

const PHASES: { phase: Phase; label: string; duration: number; color: string }[] = [
  { phase: "inhale", label: "Breathe In", duration: 4, color: "#38bdf8" },
  { phase: "hold", label: "Hold", duration: 7, color: "#a78bfa" },
  { phase: "exhale", label: "Breathe Out", duration: 8, color: "#34d399" },
];

export default function BreathePage() {
  const [isActive, setIsActive] = useState(false);
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [countdown, setCountdown] = useState(4);
  const [cycleCount, setCycleCount] = useState(0);

  const currentPhase = PHASES[phaseIndex];

  const advancePhase = useCallback(() => {
    setPhaseIndex((prev) => {
      const next = (prev + 1) % PHASES.length;
      if (next === 0) setCycleCount((c) => c + 1);
      return next;
    });
  }, []);

  useEffect(() => {
    if (!isActive) return;

    setCountdown(currentPhase.duration);

    const interval = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          advancePhase();
          return PHASES[(phaseIndex + 1) % PHASES.length].duration;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isActive, phaseIndex, currentPhase.duration, advancePhase]);

  const circleScale = currentPhase.phase === "inhale" ? 1.4 : currentPhase.phase === "exhale" ? 0.7 : 1.0;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden">
      {/* Full-screen ambient background — NO sidebar, fully immersive */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-[#0c1222] to-blue-950" />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[150px] transition-colors duration-[4000ms]"
        style={{ backgroundColor: `${currentPhase.color}15` }}
      />
      {/* Subtle stars */}
      {[...Array(20)].map((_, i) => {
        const rand1 = (i * 11) % 10 / 10;
        const rand2 = (i * 13) % 10 / 10;
        const rand3 = (i * 17) % 10 / 10;
        const rand4 = (i * 19) % 10 / 10;
        return (
          <motion.div
            key={i}
            className="absolute w-0.5 h-0.5 bg-white/20 rounded-full"
            animate={{ opacity: [0.1, 0.5, 0.1] }}
            transition={{ duration: 2 + rand1 * 3, repeat: Infinity, delay: rand2 * 3 }}
            style={{ left: `${rand3 * 100}%`, top: `${rand4 * 100}%` }}
          />
        );
      })}

      {/* Back Button */}
      <Link
        href="/patient"
        className="absolute top-6 left-6 z-20 flex items-center gap-2 text-slate-500 hover:text-white transition-colors text-sm backdrop-blur-sm bg-white/5 px-4 py-2 rounded-full border border-white/10"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Safety
      </Link>

      {/* Crisis Hotline */}
      <div className="absolute top-6 right-6 z-20 text-right">
        <p className="text-[10px] text-slate-600 uppercase tracking-wider">In crisis?</p>
        <a href="tel:988" className="text-sm text-sky-400 font-semibold hover:text-sky-300 transition-colors">
          Call 988 ❤️
        </a>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center gap-12">
        {/* Title */}
        <div className="text-center">
          <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
            <Wind className="text-sky-400" /> Breathe With Me
          </h1>
          <p className="text-slate-500 text-sm">4-7-8 Breathing Technique • A DBT Grounding Exercise</p>
        </div>

        {/* Breathing Circle */}
        <div className="relative w-64 h-64 flex items-center justify-center">
          {/* Outer Glow Rings */}
          <motion.div
            animate={{
              scale: isActive ? [1, 1.1, 1] : 1,
              opacity: isActive ? [0.3, 0.1, 0.3] : 0.1,
            }}
            transition={{ duration: currentPhase.duration, repeat: Infinity, ease: "easeInOut" }}
            className="absolute w-64 h-64 rounded-full border"
            style={{ borderColor: `${currentPhase.color}30` }}
          />
          <motion.div
            animate={{
              scale: isActive ? [1, 1.2, 1] : 1,
              opacity: isActive ? [0.2, 0.05, 0.2] : 0.05,
            }}
            transition={{ duration: currentPhase.duration, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            className="absolute w-72 h-72 rounded-full border"
            style={{ borderColor: `${currentPhase.color}20` }}
          />
          <motion.div
            animate={{
              scale: isActive ? [1, 1.3, 1] : 1,
              opacity: isActive ? [0.1, 0.03, 0.1] : 0.03,
            }}
            transition={{ duration: currentPhase.duration, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute w-80 h-80 rounded-full border"
            style={{ borderColor: `${currentPhase.color}10` }}
          />

          {/* Main Circle */}
          <motion.div
            animate={{ scale: isActive ? circleScale : 1 }}
            transition={{ duration: currentPhase.duration, ease: "easeInOut" }}
            className="w-48 h-48 rounded-full flex flex-col items-center justify-center"
            style={{
              background: `radial-gradient(circle, ${currentPhase.color}30, ${currentPhase.color}10)`,
              boxShadow: `0 0 80px ${currentPhase.color}20, inset 0 0 60px ${currentPhase.color}10`,
              border: `2px solid ${currentPhase.color}40`,
            }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={`${phaseIndex}-${countdown}`}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="text-center"
              >
                {isActive ? (
                  <>
                    <p className="text-4xl font-bold mb-1" style={{ color: currentPhase.color }}>
                      {countdown}
                    </p>
                    <p className="text-sm font-medium" style={{ color: `${currentPhase.color}CC` }}>
                      {currentPhase.label}
                    </p>
                  </>
                ) : (
                  <p className="text-sm text-slate-400">Tap to Start</p>
                )}
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Controls */}
        <div className="flex flex-col items-center gap-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              setIsActive(!isActive);
              if (!isActive) {
                setPhaseIndex(0);
                setCountdown(4);
              }
            }}
            className={`
              px-8 py-3 rounded-2xl font-semibold text-base transition-all
              ${isActive
                ? "bg-slate-700/50 text-slate-300 border border-slate-600 hover:bg-slate-600/50"
                : "bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-[0_0_30px_rgba(56,189,248,0.3)] hover:shadow-[0_0_40px_rgba(56,189,248,0.5)]"
              }
            `}
          >
            {isActive ? "Pause" : "Begin Breathing"}
          </motion.button>

          {cycleCount > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center gap-2 text-sm text-slate-500"
            >
              <Heart className="w-4 h-4 text-red-400" />
              {cycleCount} cycle{cycleCount > 1 ? "s" : ""} completed
            </motion.div>
          )}
        </div>

        {/* Phase Indicators */}
        <div className="flex items-center gap-6">
          {PHASES.map((p, i) => (
            <div key={p.phase} className="flex items-center gap-2">
              <div
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  i === phaseIndex && isActive ? "scale-125" : "opacity-40"
                }`}
                style={{ backgroundColor: p.color }}
              />
              <span className={`text-xs transition-colors ${
                i === phaseIndex && isActive ? "text-white" : "text-slate-600"
              }`}>
                {p.label} ({p.duration}s)
              </span>
            </div>
          ))}
        </div>

        {/* Calming message */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="text-sm text-slate-600 text-center max-w-sm"
        >
          You are safe. This moment will pass. You are choosing healing, and that takes incredible strength.
        </motion.p>
      </div>
    </div>
  );
}

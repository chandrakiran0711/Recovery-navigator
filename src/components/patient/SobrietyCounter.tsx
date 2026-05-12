"use client";

import { motion } from "framer-motion";
import { Flame, Trophy, Star, Heart } from "lucide-react";
import { useEffect, useState } from "react";

interface SobrietyCounterProps {
  startDate: string; // ISO date string
  patientName?: string;
}

const MILESTONES = [
  { days: 1, label: "Day 1", emoji: "🌱", message: "Every journey begins with a single step." },
  { days: 7, label: "1 Week", emoji: "⭐", message: "One full week! Your brain is already healing." },
  { days: 14, label: "2 Weeks", emoji: "💪", message: "Two weeks strong. Sleep is improving." },
  { days: 30, label: "1 Month", emoji: "🏆", message: "One month! Dopamine receptors rebuilding." },
  { days: 60, label: "2 Months", emoji: "🔥", message: "Two months. You're rewriting your story." },
  { days: 90, label: "3 Months", emoji: "💎", message: "90 days — a clinical milestone in recovery." },
  { days: 180, label: "6 Months", emoji: "🌟", message: "Half a year of freedom." },
  { days: 365, label: "1 Year", emoji: "👑", message: "One year. You are proof that it works." },
];

export default function SobrietyCounter({ startDate, patientName }: SobrietyCounterProps) {
  const [displayDays, setDisplayDays] = useState(0);
  const [totalDays, setTotalDays] = useState(0);

  // Calculate totalDays client-side only to avoid hydration mismatch
  useEffect(() => {
    const sobrietyDate = new Date(startDate);
    const now = new Date();
    const days = Math.floor((now.getTime() - sobrietyDate.getTime()) / (1000 * 60 * 60 * 24));
    setTotalDays(days);

    // Animated count-up
    const duration = 1500;
    const steps = 40;
    const increment = days / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      setDisplayDays(Math.min(Math.round(increment * step), days));
      if (step >= steps) clearInterval(timer);
    }, duration / steps);

    return () => clearInterval(timer);
  }, [startDate]);

  // Find current and next milestone
  const currentMilestone = [...MILESTONES].reverse().find((m) => totalDays >= m.days);
  const nextMilestone = MILESTONES.find((m) => m.days > totalDays);
  const progressToNext = nextMilestone
    ? ((totalDays - (currentMilestone?.days || 0)) /
        (nextMilestone.days - (currentMilestone?.days || 0))) *
      100
    : 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative rounded-2xl overflow-hidden"
    >
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-sky-600/20 via-blue-600/20 to-indigo-600/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />

      {/* Animated glow */}
      <motion.div
        animate={{ opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-0 right-0 w-32 h-32 bg-sky-400/20 blur-[60px] rounded-full"
      />

      <div className="relative p-6 space-y-5">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Flame className="w-5 h-5 text-orange-400" />
            <span className="text-sm font-semibold text-white/80">Sobriety Streak</span>
          </div>
          {currentMilestone && (
            <span className="text-lg">{currentMilestone.emoji}</span>
          )}
        </div>

        {/* Big Number */}
        <div className="text-center py-2">
          <motion.div className="flex items-baseline justify-center gap-2">
            <span className="text-6xl font-bold text-white tabular-nums tracking-tight">
              {displayDays}
            </span>
            <span className="text-xl text-slate-400 font-light">days</span>
          </motion.div>
          {currentMilestone && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
              className="text-sm text-sky-300/70 mt-2 italic"
            >
              {currentMilestone.message}
            </motion.p>
          )}
        </div>

        {/* Progress to Next Milestone */}
        {nextMilestone && (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-500">
                {currentMilestone ? `${currentMilestone.label} reached` : "Just started"}
              </span>
              <span className="text-sky-400 font-medium flex items-center gap-1">
                <Trophy className="w-3 h-3" />
                Next: {nextMilestone.label} ({nextMilestone.days - totalDays} days away)
              </span>
            </div>
            <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progressToNext}%` }}
                transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
                className="h-full rounded-full bg-gradient-to-r from-sky-500 to-blue-500"
                style={{
                  boxShadow: "0 0 10px rgba(56, 189, 248, 0.5)",
                }}
              />
            </div>
          </div>
        )}

        {/* Milestone badges row */}
        <div className="flex items-center justify-between pt-2">
          {MILESTONES.slice(0, 6).map((m) => {
            const reached = totalDays >= m.days;
            return (
              <div key={m.days} className="flex flex-col items-center gap-1" title={m.label}>
                <div
                  className={`
                    w-8 h-8 rounded-full flex items-center justify-center text-sm border transition-all
                    ${reached
                      ? "bg-sky-500/20 border-sky-500/40 shadow-[0_0_8px_rgba(56,189,248,0.3)]"
                      : "bg-slate-800/50 border-slate-700 opacity-40"
                    }
                  `}
                >
                  {reached ? m.emoji : <Star className="w-3 h-3 text-slate-600" />}
                </div>
                <span className={`text-[9px] ${reached ? "text-sky-400" : "text-slate-600"}`}>
                  {m.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}

"use client";

import { useMemo, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Calendar, TrendingUp, Flame, Star } from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";
import { getPatientVitals } from "@/lib/seed-data";

const CURRENT_PATIENT_ID = "patient-1";

const MOOD_COLORS: Record<string, { bg: string; border: string; label: string; emoji: string }> = {
  great:   { bg: "#22c55e", border: "border-emerald-500/30", label: "Great", emoji: "😊" },
  good:    { bg: "#38bdf8", border: "border-sky-500/30", label: "Good", emoji: "🙂" },
  okay:    { bg: "#f59e0b", border: "border-amber-500/30", label: "Okay", emoji: "😐" },
  low:     { bg: "#f97316", border: "border-orange-500/30", label: "Low", emoji: "😔" },
  crisis:  { bg: "#ef4444", border: "border-red-500/30", label: "Crisis", emoji: "😰" },
};

function getMoodLevel(moodScore: number): string {
  if (moodScore >= 8) return "great";
  if (moodScore >= 6) return "good";
  if (moodScore >= 4) return "okay";
  if (moodScore >= 2) return "low";
  return "crisis";
}

function dateKey(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export default function MoodCalendarPage() {
  const vitals = getPatientVitals(CURRENT_PATIENT_ID);
  const [selectedKey, setSelectedKey] = useState<string | null>(null);
  const [todayKey, setTodayKey] = useState<string>("");

  // Build a lookup: "YYYY-MM-DD" → vitals entry
  const vitalsMap = useMemo(() => {
    const map = new Map<string, typeof vitals[0]>();
    vitals.forEach((v) => {
      const d = new Date(v.createdAt);
      map.set(dateKey(d), v);
    });
    return map;
  }, [vitals]);

  // Generate calendar cells based on vitals date range
  const calendarDays = useMemo(() => {
    // Use the last vitals entry date as our reference "today"
    const refDate = vitals.length > 0 ? new Date(vitals[vitals.length - 1].createdAt) : new Date();
    refDate.setHours(12, 0, 0, 0);

    // Find the start: go back 34 days, then go back to the previous Sunday
    const start = new Date(refDate);
    start.setDate(start.getDate() - 34);
    while (start.getDay() !== 0) {
      start.setDate(start.getDate() - 1);
    }

    // Generate until we pass refDate (fill complete weeks)
    const days: { date: Date; key: string }[] = [];
    const cursor = new Date(start);
    while (cursor <= refDate || days.length % 7 !== 0) {
      days.push({ date: new Date(cursor), key: dateKey(cursor) });
      cursor.setDate(cursor.getDate() + 1);
      if (days.length > 49) break; // safety cap at 7 weeks
    }
    // Pad to full week
    while (days.length % 7 !== 0) {
      days.push({ date: new Date(cursor), key: dateKey(cursor) });
      cursor.setDate(cursor.getDate() + 1);
    }

    return days;
  }, [vitals]);

  // Split into weeks
  const weeks = useMemo(() => {
    const result: typeof calendarDays[] = [];
    for (let i = 0; i < calendarDays.length; i += 7) {
      result.push(calendarDays.slice(i, i + 7));
    }
    return result;
  }, [calendarDays]);

  // Stats
  const moodAvg = vitals.length > 0
    ? (vitals.reduce((s, v) => s + v.moodScore, 0) / vitals.length).toFixed(1)
    : "—";

  const positiveStreak = (() => {
    let count = 0;
    for (let i = vitals.length - 1; i >= 0; i--) {
      if (vitals[i].moodScore >= 5) count++;
      else break;
    }
    return count;
  })();

  const bestDay = vitals.length > 0
    ? vitals.reduce((best, v) => v.moodScore > best.moodScore ? v : best, vitals[0])
    : null;

  const selectedVitals = selectedKey ? vitalsMap.get(selectedKey) : null;

  // Set today key on client only to avoid hydration mismatch
  useEffect(() => {
    setTodayKey(dateKey(new Date()));
  }, []);

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white flex items-center gap-3">
          <Calendar className="text-sky-400" /> Mood Calendar
        </h1>
        <p className="text-slate-400 mt-1">Your emotional landscape over the past month</p>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <GlassCard hoverable={false} className="!p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-sky-500/20 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-sky-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">{moodAvg}<span className="text-sm text-slate-500">/10</span></p>
              <p className="text-xs text-slate-500">Average Mood (30d)</p>
            </div>
          </div>
        </GlassCard>
        <GlassCard hoverable={false} className="!p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center">
              <Flame className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-emerald-400">{positiveStreak} <span className="text-sm text-slate-500">days</span></p>
              <p className="text-xs text-slate-500">Positive Mood Streak</p>
            </div>
          </div>
        </GlassCard>
        <GlassCard hoverable={false} className="!p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center">
              <Star className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-amber-400">
                {bestDay ? new Date(bestDay.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric" }) : "—"}
              </p>
              <p className="text-xs text-slate-500">Best Day (Mood {bestDay?.moodScore}/10)</p>
            </div>
          </div>
        </GlassCard>
      </div>

      {/* Calendar Grid */}
      <GlassCard hoverable={false} className="!p-6">
        {/* Day Headers */}
        <div className="grid grid-cols-7 gap-2 mb-3">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
            <div key={d} className="text-center text-[10px] text-slate-600 uppercase tracking-wider font-semibold">
              {d}
            </div>
          ))}
        </div>

        {/* Week Rows */}
        <div className="space-y-2">
          {weeks.map((week, wi) => (
            <div key={wi} className="grid grid-cols-7 gap-2">
              {week.map((day) => {
                const vital = vitalsMap.get(day.key);
                const lastVitalDate = vitals.length > 0 ? new Date(vitals[vitals.length - 1].createdAt) : new Date();
                const isFuture = day.date > lastVitalDate;
                const isToday = todayKey !== "" && day.key === todayKey;
                const isSelected = selectedKey === day.key;
                const mood = vital ? getMoodLevel(vital.moodScore) : null;
                const moodConfig = mood ? MOOD_COLORS[mood] : null;

                return (
                  <motion.button
                    key={day.key}
                    whileHover={vital ? { scale: 1.15, y: -2 } : {}}
                    whileTap={vital ? { scale: 0.9 } : {}}
                    onClick={() => vital && setSelectedKey(isSelected ? null : day.key)}
                    disabled={!vital}
                    className={`
                      aspect-square rounded-xl flex flex-col items-center justify-center relative
                      transition-all duration-200 cursor-${vital ? "pointer" : "default"}
                      ${isSelected ? "ring-2 ring-white ring-offset-2 ring-offset-slate-900" : ""}
                      ${isToday ? "ring-1 ring-sky-500/50" : ""}
                    `}
                    style={{
                      backgroundColor: isFuture
                        ? "transparent"
                        : moodConfig
                          ? `${moodConfig.bg}${isSelected ? "DD" : "99"}`
                          : "rgba(30,41,59,0.3)",
                      border: isFuture ? "1px dashed rgba(255,255,255,0.05)" : "1px solid rgba(255,255,255,0.05)",
                    }}
                  >
                    {!isFuture && (
                      <>
                        <span className="text-[11px] font-medium text-white/90">
                          {day.date.getDate()}
                        </span>
                        {moodConfig && (
                          <span className="text-xs leading-none">{moodConfig.emoji}</span>
                        )}
                      </>
                    )}
                    {isToday && (
                      <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-sky-400" />
                    )}
                  </motion.button>
                );
              })}
            </div>
          ))}
        </div>

        {/* Legend */}
        <div className="flex items-center justify-center gap-5 mt-6 pt-4 border-t border-white/5">
          {Object.entries(MOOD_COLORS).map(([key, config]) => (
            <div key={key} className="flex items-center gap-1.5">
              <div className="w-3.5 h-3.5 rounded-sm" style={{ backgroundColor: `${config.bg}99` }} />
              <span className="text-[10px] text-slate-500">{config.emoji} {config.label}</span>
            </div>
          ))}
        </div>
      </GlassCard>

      {/* Selected Day Detail */}
      {selectedVitals && (
        <motion.div
          key={selectedKey}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <GlassCard hoverable={false} className="!border-l-4 !border-l-sky-500">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="text-lg font-semibold text-white">
                  {new Date(selectedVitals.createdAt).toLocaleDateString("en-US", {
                    weekday: "long", month: "long", day: "numeric",
                  })}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Overall Mood: {selectedVitals.moodScore}/10 {MOOD_COLORS[getMoodLevel(selectedVitals.moodScore)].emoji}
                </p>
              </div>
              <button
                onClick={() => setSelectedKey(null)}
                className="text-slate-600 hover:text-white text-sm transition-colors"
              >
                ✕
              </button>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-5 gap-4 text-center">
              {[
                { label: "Stress", value: selectedVitals.stressLevel, color: "#ef4444", bad: true },
                { label: "Sleep Quality", value: selectedVitals.sleepQuality, color: "#38bdf8", bad: false },
                { label: "Cravings", value: selectedVitals.cravingIntensity, color: "#f59e0b", bad: true },
                { label: "Mood", value: selectedVitals.moodScore, color: "#a78bfa", bad: false },
                { label: "Routine", value: 10 - selectedVitals.routineDisruption, color: "#34d399", bad: false },
              ].map((m) => (
                <div key={m.label}>
                  <div className="relative w-14 h-14 mx-auto mb-2">
                    <svg className="w-14 h-14 -rotate-90" viewBox="0 0 56 56">
                      <circle cx="28" cy="28" r="24" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="4" />
                      <circle
                        cx="28" cy="28" r="24" fill="none"
                        stroke={m.color}
                        strokeWidth="4"
                        strokeLinecap="round"
                        strokeDasharray={`${(m.value / 10) * 150.8} 150.8`}
                        opacity="0.9"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-sm font-bold text-white">{m.value}</span>
                    </div>
                  </div>
                  <p className="text-[10px] text-slate-500">{m.label}</p>
                </div>
              ))}
            </div>

            {/* Trigger & Distortion */}
            {(selectedVitals.identifiedTrigger || selectedVitals.identifiedDistortion) && (
              <div className="mt-5 pt-4 border-t border-white/5 flex items-center gap-6">
                {selectedVitals.identifiedTrigger && (
                  <div>
                    <span className="text-[10px] text-slate-600 uppercase tracking-wider">Trigger</span>
                    <p className="text-sm text-amber-400 font-medium capitalize mt-0.5">{selectedVitals.identifiedTrigger}</p>
                  </div>
                )}
                {selectedVitals.identifiedDistortion && (
                  <div>
                    <span className="text-[10px] text-slate-600 uppercase tracking-wider">Distortion</span>
                    <p className="text-sm text-red-400 font-medium mt-0.5">{selectedVitals.identifiedDistortion}</p>
                  </div>
                )}
              </div>
            )}
          </GlassCard>
        </motion.div>
      )}

      {/* Tip */}
      {!selectedVitals && (
        <p className="text-center text-sm text-slate-600 italic">
          💡 Click on any colored day to see your detailed vitals breakdown
        </p>
      )}
    </div>
  );
}

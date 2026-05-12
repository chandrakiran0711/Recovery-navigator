"use client";

import { useMemo } from "react";
import { BarChart3, TrendingUp, TrendingDown, Minus } from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";
import RiskBadge from "@/components/ui/RiskBadge";
import { getPatientVitals } from "@/lib/seed-data";
import { calculateRiskScore } from "@/lib/risk-engine";

const CURRENT_PATIENT_ID = "patient-1";

const METRIC_CONFIG = [
  { key: "stressLevel" as const, label: "Stress", color: "#ef4444", invertTrend: true },
  { key: "sleepQuality" as const, label: "Sleep Quality", color: "#38bdf8", invertTrend: false },
  { key: "cravingIntensity" as const, label: "Cravings", color: "#f59e0b", invertTrend: true },
  { key: "moodScore" as const, label: "Mood", color: "#a78bfa", invertTrend: false },
  { key: "routineDisruption" as const, label: "Routine Disruption", color: "#fb923c", invertTrend: true },
];

export default function VitalsPage() {
  const vitals = getPatientVitals(CURRENT_PATIENT_ID);
  const risk = calculateRiskScore(vitals);

  const chartData = useMemo(() => {
    return vitals.map((v) => ({
      date: new Date(v.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      stressLevel: v.stressLevel,
      sleepQuality: v.sleepQuality,
      cravingIntensity: v.cravingIntensity,
      moodScore: v.moodScore,
      routineDisruption: v.routineDisruption,
    }));
  }, [vitals]);

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <BarChart3 className="text-sky-400" /> My Vitals
          </h1>
          <p className="text-slate-400 mt-1">Your 30-day recovery trend analysis</p>
        </div>
        <RiskBadge level={risk.level} score={risk.score} />
      </div>

      {/* AI Insight */}
      <GlassCard hoverable={false} className="!border-l-4 !border-l-sky-500">
        <p className="text-sm text-slate-300 leading-relaxed">{risk.plainEnglish}</p>
        <p className="text-sky-400/70 text-sm mt-2 italic">{risk.suggestedAction}</p>
      </GlassCard>

      {/* Metric Charts */}
      {METRIC_CONFIG.map((metric) => {
        const values = chartData.map((d) => d[metric.key]);
        const avg = values.reduce((a, b) => a + b, 0) / values.length;
        const recent3 = values.slice(-3);
        const earlier3 = values.slice(-6, -3);
        const recentAvg = recent3.reduce((a, b) => a + b, 0) / recent3.length;
        const earlierAvg = earlier3.length > 0 ? earlier3.reduce((a, b) => a + b, 0) / earlier3.length : recentAvg;
        const trend = recentAvg - earlierAvg;
        const isGood = metric.invertTrend ? trend < -0.5 : trend > 0.5;
        const isBad = metric.invertTrend ? trend > 0.5 : trend < -0.5;

        return (
          <GlassCard key={metric.key} hoverable={false}>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: metric.color }} />
                <h3 className="text-white font-semibold">{metric.label}</h3>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs text-slate-500">Avg: {avg.toFixed(1)}/10</span>
                <div className={`flex items-center gap-1 text-xs font-medium ${isGood ? "text-emerald-400" : isBad ? "text-red-400" : "text-slate-500"}`}>
                  {isGood ? <TrendingUp className="w-3 h-3" /> : isBad ? <TrendingDown className="w-3 h-3" /> : <Minus className="w-3 h-3" />}
                  {isGood ? "Improving" : isBad ? "Worsening" : "Stable"}
                </div>
              </div>
            </div>

            {/* Simple SVG Sparkline Chart */}
            <div className="h-24 w-full">
              <svg viewBox={`0 0 ${chartData.length * 20} 100`} className="w-full h-full" preserveAspectRatio="none">
                {/* Grid lines */}
                {[25, 50, 75].map((y) => (
                  <line key={y} x1="0" y1={y} x2={chartData.length * 20} y2={y} stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
                ))}

                {/* Area fill */}
                <path
                  d={`
                    M 0 ${100 - values[0] * 10}
                    ${values.map((v, i) => `L ${i * 20} ${100 - v * 10}`).join(" ")}
                    L ${(values.length - 1) * 20} 100
                    L 0 100
                    Z
                  `}
                  fill={`${metric.color}15`}
                />

                {/* Line */}
                <path
                  d={`M 0 ${100 - values[0] * 10} ${values.map((v, i) => `L ${i * 20} ${100 - v * 10}`).join(" ")}`}
                  fill="none"
                  stroke={metric.color}
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Dots */}
                {values.map((v, i) => (
                  <circle
                    key={i}
                    cx={i * 20}
                    cy={100 - v * 10}
                    r="3"
                    fill={metric.color}
                    opacity={i >= values.length - 3 ? 1 : 0.3}
                  />
                ))}
              </svg>
            </div>

            {/* Date labels */}
            <div className="flex justify-between mt-2">
              <span className="text-[10px] text-slate-600">{chartData[0]?.date}</span>
              <span className="text-[10px] text-slate-600">{chartData[Math.floor(chartData.length / 2)]?.date}</span>
              <span className="text-[10px] text-slate-600">{chartData[chartData.length - 1]?.date}</span>
            </div>
          </GlassCard>
        );
      })}

      {/* Trigger Frequency */}
      <GlassCard hoverable={false}>
        <h3 className="text-white font-semibold mb-4">Trigger Frequency (Last 30 Days)</h3>
        <div className="space-y-3">
          {(() => {
            const triggers = vitals.filter((v) => v.identifiedTrigger).map((v) => v.identifiedTrigger!);
            const counts = triggers.reduce((acc, t) => { acc[t] = (acc[t] || 0) + 1; return acc; }, {} as Record<string, number>);
            const max = Math.max(...Object.values(counts), 1);

            return Object.entries(counts)
              .sort((a, b) => b[1] - a[1])
              .map(([trigger, count]) => (
                <div key={trigger} className="flex items-center gap-3">
                  <span className="text-sm text-slate-400 w-28 capitalize">{trigger}</span>
                  <div className="flex-1 h-6 bg-slate-800/50 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-sky-500 to-blue-600 flex items-center justify-end pr-2"
                      style={{ width: `${(count / max) * 100}%`, minWidth: "2rem" }}
                    >
                      <span className="text-[10px] text-white font-bold">{count}</span>
                    </div>
                  </div>
                </div>
              ));
          })()}
        </div>
      </GlassCard>
    </div>
  );
}

"use client";

import { useState, useEffect } from "react";
import { Anchor, Swords, BarChart3, Wind, TrendingUp, Moon, Brain, MessageCircle, ArrowRight } from "lucide-react";
import Link from "next/link";
import GlassCard from "@/components/ui/GlassCard";
import MetricGauge from "@/components/ui/MetricGauge";
import RiskBadge from "@/components/ui/RiskBadge";
import SobrietyCounter from "@/components/patient/SobrietyCounter";
import { getPatientVitals, getPatientSimulations } from "@/lib/seed-data";
import { calculateRiskScore } from "@/lib/risk-engine";

// For demo purposes, we use patient-1's data
const CURRENT_PATIENT_ID = "patient-1";

export default function PatientHome() {
  const [greeting, setGreeting] = useState("afternoon");

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting("morning");
    else if (hour < 17) setGreeting("afternoon");
    else setGreeting("evening");
  }, []);

  const vitals = getPatientVitals(CURRENT_PATIENT_ID);
  const latest = vitals[vitals.length - 1];
  const risk = calculateRiskScore(vitals);
  const sims = getPatientSimulations(CURRENT_PATIENT_ID);
  const latestSim = sims[sims.length - 1];

  const quickActions = [
    {
      href: "/patient/anchor",
      icon: Anchor,
      label: "Talk to Anchor",
      desc: "Your AI recovery companion",
      color: "sky",
    },
    {
      href: "/patient/forge",
      icon: Swords,
      label: "Resilience Forge",
      desc: "Practice trigger scenarios",
      color: "purple",
    },
    {
      href: "/patient/vitals",
      icon: BarChart3,
      label: "My Vitals",
      desc: "View your 30-day trends",
      color: "emerald",
    },
    {
      href: "/breathe",
      icon: Wind,
      label: "Breathe",
      desc: "Guided breathing exercise",
      color: "amber",
    },
  ];

  const colorClasses: Record<string, { bg: string; border: string; text: string; shadow: string }> = {
    sky: { bg: "bg-sky-500/10", border: "border-sky-500/20", text: "text-sky-400", shadow: "hover:shadow-[0_0_20px_rgba(56,189,248,0.2)]" },
    purple: { bg: "bg-purple-500/10", border: "border-purple-500/20", text: "text-purple-400", shadow: "hover:shadow-[0_0_20px_rgba(168,85,247,0.2)]" },
    emerald: { bg: "bg-emerald-500/10", border: "border-emerald-500/20", text: "text-emerald-400", shadow: "hover:shadow-[0_0_20px_rgba(52,211,153,0.2)]" },
    amber: { bg: "bg-amber-500/10", border: "border-amber-500/20", text: "text-amber-400", shadow: "hover:shadow-[0_0_20px_rgba(245,158,11,0.2)]" },
  };

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">
            Good {greeting}, <span className="text-sky-400">Alex</span> 👋
          </h1>
          <p className="text-slate-400 mt-1">Here&apos;s your recovery snapshot for today.</p>
        </div>
        <RiskBadge level={risk.level} score={risk.score} />
      </div>

      {/* Sobriety Counter + Daily Check-in — Side by Side */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sobriety Counter */}
        <SobrietyCounter startDate="2026-04-01T00:00:00Z" patientName="Alex" />

        {/* Daily Check-in Prompt */}
        <Link href="/patient/anchor" className="block group">
          <GlassCard
            hoverable={true}
            glowColor="rgba(56,189,248,0.2)"
            className="h-full flex flex-col justify-between !p-6"
          >
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-9 h-9 rounded-full bg-sky-500/20 flex items-center justify-center">
                  <MessageCircle className="w-5 h-5 text-sky-400" />
                </div>
                <span className="text-xs text-sky-400 font-semibold uppercase tracking-wider">Daily Check-in</span>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">How are you feeling today?</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Take 2 minutes to check in with Anchor AI. Your vitals will be automatically extracted and logged to your timeline.
              </p>
            </div>
            <div className="flex items-center text-sky-400 font-medium text-sm mt-4 group-hover:text-sky-300 transition-colors">
              Start Check-in <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </GlassCard>
        </Link>
      </div>

      {/* Today's Vitals */}
      {latest && (
        <GlassCard hoverable={false} className="!p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-white flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-sky-400" />
              Today&apos;s Vitals
            </h2>
            <span className="text-xs text-slate-500">
              {new Date(latest.createdAt).toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" })}
            </span>
          </div>
          <div className="flex items-center justify-around flex-wrap gap-6">
            <MetricGauge label="Stress" value={latest.stressLevel} color="auto" icon={<Brain className="w-4 h-4" />} />
            <MetricGauge label="Sleep" value={latest.sleepQuality} color="#38bdf8" icon={<Moon className="w-4 h-4" />} />
            <MetricGauge label="Cravings" value={latest.cravingIntensity} color="auto" />
            <MetricGauge label="Mood" value={latest.moodScore} color="#a78bfa" />
            <MetricGauge label="Routine" value={10 - latest.routineDisruption} color="#34d399" />
          </div>
        </GlassCard>
      )}

      {/* AI Insight */}
      <GlassCard hoverable={false} className="border-sky-500/20 !border-l-4 !border-l-sky-500">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-full bg-sky-500/20 flex items-center justify-center flex-shrink-0 mt-1">
            <Anchor className="w-5 h-5 text-sky-400" />
          </div>
          <div>
            <p className="text-sm font-medium text-sky-400 mb-1">Anchor&apos;s Insight</p>
            <p className="text-slate-300 text-sm leading-relaxed">{risk.plainEnglish}</p>
            <p className="text-sky-400/70 text-sm mt-2 italic">{risk.suggestedAction}</p>
          </div>
        </div>
      </GlassCard>

      {/* Last Forge Session */}
      {latestSim && (
        <GlassCard hoverable={false} className="!border-l-4 !border-l-purple-500">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center flex-shrink-0 mt-1">
              <Swords className="w-5 h-5 text-purple-400" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-purple-400 mb-1">Last Forge Session</p>
                <span className="text-xs text-slate-600">
                  {new Date(latestSim.completedAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                </span>
              </div>
              <p className="text-slate-300 text-sm">
                Scenario: <span className="text-white font-medium">{latestSim.scenarioPrompt.slice(0, 60)}...</span>
              </p>
              <div className="flex items-center gap-3 mt-2">
                <span className="text-xs text-slate-500">Resilience Score:</span>
                <span className={`text-sm font-bold ${latestSim.resilienceScore >= 70 ? "text-emerald-400" : latestSim.resilienceScore >= 50 ? "text-amber-400" : "text-red-400"}`}>
                  {latestSim.resilienceScore}/100
                </span>
              </div>
            </div>
          </div>
        </GlassCard>
      )}

      {/* Quick Actions Grid */}
      <div>
        <h2 className="text-lg font-semibold text-white mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action) => {
            const c = colorClasses[action.color];
            const Icon = action.icon;
            return (
              <Link key={action.href} href={action.href}>
                <GlassCard className={`${c.shadow} h-full`}>
                  <div className={`w-12 h-12 rounded-xl ${c.bg} border ${c.border} flex items-center justify-center mb-4`}>
                    <Icon className={`w-6 h-6 ${c.text}`} />
                  </div>
                  <h3 className="text-white font-semibold mb-1">{action.label}</h3>
                  <p className="text-slate-500 text-sm">{action.desc}</p>
                </GlassCard>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}


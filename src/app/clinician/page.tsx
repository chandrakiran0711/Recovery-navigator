"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  AlertTriangle,
  Users,
  TrendingUp,
  Activity,
  ChevronRight,
  Brain,
  Lightbulb,
} from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";
import RiskBadge from "@/components/ui/RiskBadge";
import MetricGauge from "@/components/ui/MetricGauge";
import { getPatients, getPatientVitals, getPatientSimulations } from "@/lib/seed-data";
import { calculateRiskScore } from "@/lib/risk-engine";
import { PatientSummary } from "@/lib/types";
import Link from "next/link";

export default function ClinicianDashboard() {
  const [selectedPatientId, setSelectedPatientId] = useState<string | null>(null);

  const patients = getPatients();

  const patientSummaries: PatientSummary[] = useMemo(() => {
    return patients.map((user) => {
      const vitals = getPatientVitals(user.id);
      const riskAssessment = calculateRiskScore(vitals);
      const sims = getPatientSimulations(user.id);
      const latestVitals = vitals[vitals.length - 1];
      const daysInProgram = Math.round(
        (Date.now() - new Date(user.createdAt).getTime()) / (1000 * 60 * 60 * 24)
      );

      return {
        user,
        riskAssessment,
        latestVitals,
        recentSimScore: sims.length > 0 ? sims[sims.length - 1].resilienceScore : undefined,
        daysInProgram,
      };
    }).sort((a, b) => b.riskAssessment.score - a.riskAssessment.score);
  }, [patients]);

  const highRisk = patientSummaries.filter((p) => p.riskAssessment.level === "HIGH");
  const mediumRisk = patientSummaries.filter((p) => p.riskAssessment.level === "MEDIUM");
  const lowRisk = patientSummaries.filter((p) => p.riskAssessment.level === "LOW");

  const selectedPatient = selectedPatientId
    ? patientSummaries.find((p) => p.user.id === selectedPatientId)
    : null;

  // Generate morning briefing insight
  const morningInsight = useMemo(() => {
    const parts: string[] = [];
    
    if (highRisk.length > 0) {
      parts.push(
        `⚠️ ${highRisk.length} of ${patients.length} patients are at HIGH risk today: ${highRisk.map((p) => p.user.name).join(", ")}.`
      );
    }

    // Find common trigger
    const allTriggers = patientSummaries
      .filter((p) => p.latestVitals?.identifiedTrigger)
      .map((p) => p.latestVitals.identifiedTrigger!);
    const triggerCounts = allTriggers.reduce((acc, t) => { acc[t] = (acc[t] || 0) + 1; return acc; }, {} as Record<string, number>);
    const topTrigger = Object.entries(triggerCounts).sort((a, b) => b[1] - a[1])[0];

    if (topTrigger && topTrigger[1] >= 2) {
      parts.push(
        `The most common trigger across the cohort is "${topTrigger[0]}" (affecting ${topTrigger[1]} patients). Consider addressing this in today's group session.`
      );
    }

    if (mediumRisk.length >= 3) {
      parts.push(
        `${mediumRisk.length} patients are in the MEDIUM risk zone — they could benefit from proactive check-ins today.`
      );
    }

    parts.push(
      `Recommendation: Focus today's IOP group session on trigger management and boundary-setting techniques.`
    );

    return parts.join(" ");
  }, [patientSummaries, highRisk, mediumRisk, patients.length]);

  return (
    <div className="flex h-screen">
      {/* Main Dashboard */}
      <div className="flex-1 overflow-y-auto p-8 space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <LayoutDashboard className="text-indigo-400" /> Omni-View Dashboard
          </h1>
          <p className="text-slate-400 mt-1">Good morning, Dr. Rivera. Here&apos;s your cohort at a glance.</p>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <GlassCard hoverable={false} className="!p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-red-500/20 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-red-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">{highRisk.length}</p>
                <p className="text-xs text-slate-500">High Risk</p>
              </div>
            </div>
          </GlassCard>
          <GlassCard hoverable={false} className="!p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center">
                <Activity className="w-5 h-5 text-amber-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">{mediumRisk.length}</p>
                <p className="text-xs text-slate-500">Medium Risk</p>
              </div>
            </div>
          </GlassCard>
          <GlassCard hoverable={false} className="!p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-emerald-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">{lowRisk.length}</p>
                <p className="text-xs text-slate-500">Low Risk</p>
              </div>
            </div>
          </GlassCard>
          <GlassCard hoverable={false} className="!p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-500/20 flex items-center justify-center">
                <Users className="w-5 h-5 text-indigo-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">{patients.length}</p>
                <p className="text-xs text-slate-500">Total Patients</p>
              </div>
            </div>
          </GlassCard>
        </div>

        {/* AI Morning Briefing (Use Case 3) */}
        <GlassCard hoverable={false} className="!border-l-4 !border-l-indigo-500">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-indigo-500/20 flex items-center justify-center flex-shrink-0 mt-1">
              <Brain className="w-5 h-5 text-indigo-400" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <p className="text-sm font-semibold text-indigo-400">AI Morning Briefing</p>
                <Lightbulb className="w-3 h-3 text-indigo-400" />
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">{morningInsight}</p>
            </div>
          </div>
        </GlassCard>

        {/* Risk Heatmap */}
        <div>
          <h2 className="text-lg font-semibold text-white mb-4">Cohort Risk Heatmap</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {patientSummaries.map((ps) => {
              const riskColors = {
                HIGH: { bg: "bg-red-500/15", border: "border-red-500/30", hover: "hover:border-red-400/50" },
                MEDIUM: { bg: "bg-amber-500/15", border: "border-amber-500/30", hover: "hover:border-amber-400/50" },
                LOW: { bg: "bg-emerald-500/15", border: "border-emerald-500/30", hover: "hover:border-emerald-400/50" },
              };
              const rc = riskColors[ps.riskAssessment.level];

              return (
                <motion.button
                  key={ps.user.id}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setSelectedPatientId(ps.user.id)}
                  className={`
                    ${rc.bg} ${rc.border} ${rc.hover}
                    border rounded-xl p-4 text-left transition-all
                    ${selectedPatientId === ps.user.id ? "ring-2 ring-indigo-400/50" : ""}
                  `}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-xs text-white font-bold">
                      {ps.user.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-white font-medium truncate">{ps.user.name}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <RiskBadge level={ps.riskAssessment.level} score={ps.riskAssessment.score} size="sm" />
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Patient List Table */}
        <div>
          <h2 className="text-lg font-semibold text-white mb-4">Patient Details</h2>
          <div className="space-y-2">
            {patientSummaries.map((ps) => (
              <motion.button
                key={ps.user.id}
                whileHover={{ x: 4 }}
                onClick={() => setSelectedPatientId(ps.user.id)}
                className={`
                  w-full glass-panel rounded-xl p-4 flex items-center gap-4 text-left transition-all
                  ${selectedPatientId === ps.user.id ? "!border-indigo-500/40" : ""}
                `}
              >
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                  {ps.user.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white font-medium">{ps.user.name}</p>
                  <p className="text-xs text-slate-500">Day {ps.daysInProgram} in program</p>
                </div>
                <div className="hidden sm:flex items-center gap-6 text-center">
                  <div>
                    <p className="text-sm font-semibold text-white">{ps.latestVitals?.stressLevel || "—"}</p>
                    <p className="text-[10px] text-slate-500">Stress</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{ps.latestVitals?.sleepQuality || "—"}</p>
                    <p className="text-[10px] text-slate-500">Sleep</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{ps.latestVitals?.cravingIntensity || "—"}</p>
                    <p className="text-[10px] text-slate-500">Cravings</p>
                  </div>
                </div>
                <RiskBadge level={ps.riskAssessment.level} score={ps.riskAssessment.score} size="sm" />
                <ChevronRight className="w-4 h-4 text-slate-600" />
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* Right Panel — Patient Detail */}
      <div className="w-80 glass-panel border-t-0 border-b-0 border-r-0 p-6 space-y-6 hidden xl:block overflow-y-auto">
        {selectedPatient ? (
          <>
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-xl font-bold mx-auto mb-3">
                {selectedPatient.user.avatar}
              </div>
              <h3 className="text-white font-semibold text-lg">{selectedPatient.user.name}</h3>
              <p className="text-xs text-slate-500">Day {selectedPatient.daysInProgram} in program</p>
              <div className="mt-2">
                <RiskBadge level={selectedPatient.riskAssessment.level} score={selectedPatient.riskAssessment.score} />
              </div>
            </div>

            <div className="border-t border-white/5 pt-4">
              <h4 className="text-xs text-slate-500 uppercase tracking-wider font-semibold mb-3">Latest Vitals</h4>
              <div className="grid grid-cols-2 gap-3">
                <MetricGauge label="Stress" value={selectedPatient.latestVitals?.stressLevel || 0} color="auto" size={70} />
                <MetricGauge label="Sleep" value={selectedPatient.latestVitals?.sleepQuality || 0} color="#38bdf8" size={70} />
                <MetricGauge label="Cravings" value={selectedPatient.latestVitals?.cravingIntensity || 0} color="auto" size={70} />
                <MetricGauge label="Mood" value={selectedPatient.latestVitals?.moodScore || 0} color="#a78bfa" size={70} />
              </div>
            </div>

            {selectedPatient.recentSimScore !== undefined && (
              <div className="border-t border-white/5 pt-4">
                <h4 className="text-xs text-slate-500 uppercase tracking-wider font-semibold mb-2">Last Forge Score</h4>
                <div className="flex items-center gap-3">
                  <div className="text-2xl font-bold text-white">{selectedPatient.recentSimScore}</div>
                  <span className="text-xs text-slate-500">/ 100</span>
                </div>
              </div>
            )}

            <div className="border-t border-white/5 pt-4">
              <h4 className="text-xs text-slate-500 uppercase tracking-wider font-semibold mb-2">AI Risk Summary</h4>
              <p className="text-sm text-slate-300 leading-relaxed">
                {selectedPatient.riskAssessment.plainEnglish}
              </p>
            </div>

            <div className="border-t border-white/5 pt-4">
              <h4 className="text-xs text-slate-500 uppercase tracking-wider font-semibold mb-2">Suggested Action</h4>
              <p className="text-sm text-indigo-300 italic">
                {selectedPatient.riskAssessment.suggestedAction}
              </p>
            </div>
          </>
        ) : (
          <div className="text-center py-12">
            <Users className="w-10 h-10 text-slate-700 mx-auto mb-3" />
            <p className="text-sm text-slate-600">Select a patient from the heatmap or list to view details.</p>
          </div>
        )}
      </div>
    </div>
  );
}

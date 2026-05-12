// ============================================
// Project Navigator — Relapse Risk Engine
// ============================================
// Algorithm: Weighted scoring of vitals over a 7-day rolling window.
//
// Risk Score = (
//   (avg_stress_7d × 0.25) +
//   ((10 - avg_sleep_quality_7d) × 0.25) +
//   (avg_craving_7d × 0.30) +
//   (avg_routine_disruption_7d × 0.20)
// ) × 10
//
// 0-30  = LOW    🟢
// 31-60 = MEDIUM 🟡
// 61-100 = HIGH  🔴
// ============================================

import { VitalEntry, RiskAssessment, RiskFactor, RiskLevel } from "./types";

export function calculateRiskScore(vitals: VitalEntry[]): RiskAssessment {
  // Take the last 7 entries (7-day window)
  const recentVitals = vitals.slice(-7);

  if (recentVitals.length === 0) {
    return {
      score: 0,
      level: "LOW",
      factors: [],
      plainEnglish: "No data available yet. Start logging your daily check-ins to see your risk profile.",
      suggestedAction: "Open Anchor AI and tell us how you're feeling today.",
    };
  }

  const n = recentVitals.length;

  // Calculate averages
  const avgStress = recentVitals.reduce((s, v) => s + v.stressLevel, 0) / n;
  const avgSleepDeficit = recentVitals.reduce((s, v) => s + (10 - v.sleepQuality), 0) / n;
  const avgCraving = recentVitals.reduce((s, v) => s + v.cravingIntensity, 0) / n;
  const avgRoutine = recentVitals.reduce((s, v) => s + v.routineDisruption, 0) / n;

  // Weighted factors
  const factors: RiskFactor[] = [
    { name: "Stress", value: round(avgStress), weight: 0.25, contribution: round(avgStress * 0.25 * 10) },
    { name: "Sleep Deficit", value: round(avgSleepDeficit), weight: 0.25, contribution: round(avgSleepDeficit * 0.25 * 10) },
    { name: "Cravings", value: round(avgCraving), weight: 0.30, contribution: round(avgCraving * 0.30 * 10) },
    { name: "Routine Disruption", value: round(avgRoutine), weight: 0.20, contribution: round(avgRoutine * 0.20 * 10) },
  ];

  // Total score (0-100)
  const rawScore = factors.reduce((s, f) => s + f.contribution, 0);
  const score = Math.min(100, Math.max(0, Math.round(rawScore)));

  // Risk level
  const level: RiskLevel = score <= 30 ? "LOW" : score <= 60 ? "MEDIUM" : "HIGH";

  // Generate plain-English summary
  const plainEnglish = generatePlainEnglish(factors, level, recentVitals);
  const suggestedAction = generateAction(level, factors);

  return { score, level, factors, plainEnglish, suggestedAction };
}

function generatePlainEnglish(factors: RiskFactor[], level: RiskLevel, vitals: VitalEntry[]): string {
  const topFactor = [...factors].sort((a, b) => b.contribution - a.contribution)[0];
  const dayCount = vitals.length;

  // Detect trends
  const recentStress = vitals.slice(-3);
  const isStressRising = recentStress.length >= 3 &&
    recentStress[2].stressLevel > recentStress[0].stressLevel;

  const sleepDeficitDays = vitals.filter(v => v.sleepQuality <= 4).length;

  // Detect consecutive high-craving days
  let consecutiveCravingDays = 0;
  for (let i = vitals.length - 1; i >= 0; i--) {
    if (vitals[i].cravingIntensity >= 7) consecutiveCravingDays++;
    else break;
  }

  // Build summary
  const parts: string[] = [];

  if (level === "HIGH") {
    parts.push(`⚠️ Your risk level is elevated over the past ${dayCount} days.`);
  } else if (level === "MEDIUM") {
    parts.push(`Your recovery metrics show moderate pressure over the past ${dayCount} days.`);
  } else {
    parts.push(`Great work! Your recovery metrics look stable over the past ${dayCount} days.`);
  }

  if (topFactor.name === "Cravings" && topFactor.value >= 6) {
    parts.push(`Your cravings have been the primary concern, averaging ${topFactor.value}/10.`);
  }

  if (consecutiveCravingDays >= 3) {
    parts.push(`You've had ${consecutiveCravingDays} consecutive days of high cravings — this is a critical pattern to address.`);
  }

  if (sleepDeficitDays >= 3) {
    parts.push(`Sleep quality has been poor for ${sleepDeficitDays} of the last ${dayCount} days. Sleep deprivation significantly increases relapse risk.`);
  }

  if (isStressRising) {
    parts.push("Stress has been trending upward over the last 3 days.");
  }

  // Find triggers
  const triggers = vitals.filter(v => v.identifiedTrigger).map(v => v.identifiedTrigger!);
  const triggerCounts = triggers.reduce((acc, t) => { acc[t] = (acc[t] || 0) + 1; return acc; }, {} as Record<string, number>);
  const topTrigger = Object.entries(triggerCounts).sort((a, b) => b[1] - a[1])[0];
  if (topTrigger && topTrigger[1] >= 2) {
    parts.push(`Your most frequent trigger has been "${topTrigger[0]}" (appeared ${topTrigger[1]} times).`);
  }

  return parts.join(" ");
}

function generateAction(level: RiskLevel, factors: RiskFactor[]): string {
  const topFactor = [...factors].sort((a, b) => b.contribution - a.contribution)[0];

  if (level === "HIGH") {
    if (topFactor.name === "Cravings") {
      return "Your cravings are at a critical level. Let's do a 5-minute Radical Acceptance meditation right now. Open the Breathe page.";
    }
    if (topFactor.name === "Sleep Deficit") {
      return "Sleep deprivation is your biggest risk factor. Try a guided body scan before bed tonight. Avoid screens 1 hour before sleep.";
    }
    return "Please reach out to your therapist or use the Crisis Breathing tool. You don't have to face this alone.";
  }

  if (level === "MEDIUM") {
    if (topFactor.name === "Stress") {
      return "Try the Resilience Forge to practice handling your stress triggers in a safe environment.";
    }
    return "Consider doing a daily 5-minute mindfulness check-in. Small consistent efforts compound over time.";
  }

  return "Keep up the momentum! Consider using the Resilience Forge to build even stronger coping skills.";
}

function round(n: number): number {
  return Math.round(n * 10) / 10;
}

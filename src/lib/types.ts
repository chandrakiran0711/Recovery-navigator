// ============================================
// Project Navigator — Shared TypeScript Types
// ============================================

export type Role = "PATIENT" | "CLINICIAN";
export type RiskLevel = "LOW" | "MEDIUM" | "HIGH";

// --- User ---
export interface UserProfile {
  id: string;
  name: string;
  role: Role;
  therapistId?: string;
  avatar?: string;
  createdAt: string;
}

// --- Vitals ---
export interface VitalEntry {
  id: string;
  userId: string;
  stressLevel: number;       // 1-10
  sleepHours: number;         // actual hours
  sleepQuality: number;       // 1-10
  cravingIntensity: number;   // 1-10
  routineDisruption: number;  // 1-10
  moodScore: number;          // 1-10
  identifiedTrigger?: string;
  identifiedDistortion?: string;
  aiSummary?: string;
  createdAt: string;
}

// --- Simulation ---
export type ScenarioCategory =
  | "family_conflict"
  | "peer_pressure"
  | "job_interview"
  | "relationship_conflict"
  | "environmental_trigger";

export interface SimSession {
  id: string;
  userId: string;
  scenarioType: ScenarioCategory;
  scenarioPrompt: string;
  resilienceScore: number;    // 0-100
  aiFeedback: string;
  transcript: string;
  completedAt: string;
}

// --- Chat ---
export interface ChatMsg {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  metadata?: {
    extractedVitals?: Partial<VitalEntry>;
    distortions?: string[];
    crisisDetected?: boolean;
  };
  createdAt: string;
}

// --- Risk Engine ---
export interface RiskAssessment {
  score: number;              // 0-100
  level: RiskLevel;
  factors: RiskFactor[];
  plainEnglish: string;       // AI-generated summary
  suggestedAction: string;
}

export interface RiskFactor {
  name: string;
  value: number;
  weight: number;
  contribution: number;
}

// --- Dashboard ---
export interface PatientSummary {
  user: UserProfile;
  riskAssessment: RiskAssessment;
  latestVitals: VitalEntry;
  recentSimScore?: number;
  daysInProgram: number;
}

// --- Cognitive Distortions ---
export const COGNITIVE_DISTORTIONS = [
  "All-or-Nothing Thinking",
  "Overgeneralization",
  "Mental Filtering",
  "Disqualifying the Positive",
  "Jumping to Conclusions",
  "Magnification / Catastrophizing",
  "Emotional Reasoning",
  "Should Statements",
  "Labeling",
  "Personalization",
] as const;

export type CognitiveDistortion = typeof COGNITIVE_DISTORTIONS[number];

// --- Scenario Categories Metadata ---
export const SCENARIO_CATEGORIES: Record<ScenarioCategory, { label: string; emoji: string; description: string }> = {
  family_conflict: {
    label: "Family Conflict",
    emoji: "🏠",
    description: "Holiday gatherings, family pressure, triggering relatives",
  },
  peer_pressure: {
    label: "Peer Pressure",
    emoji: "🍺",
    description: "Old friends, bar invitations, social drinking events",
  },
  job_interview: {
    label: "Job Interview Stress",
    emoji: "💼",
    description: "Workplace anxiety, imposter syndrome, career triggers",
  },
  relationship_conflict: {
    label: "Relationship Conflict",
    emoji: "💔",
    description: "Arguments, emotional manipulation, boundary violations",
  },
  environmental_trigger: {
    label: "Environmental Trigger",
    emoji: "🌃",
    description: "Driving past old spots, finding paraphernalia, neighborhood cues",
  },
};

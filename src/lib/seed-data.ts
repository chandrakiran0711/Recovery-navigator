// ============================================
// Project Navigator — Mock Seed Data
// ============================================
// Since we're building an impressive demo MVP, we use in-memory mock data
// instead of requiring a running PostgreSQL instance. This makes the app
// instantly runnable for the Armada Recovery interview.
// ============================================

import { UserProfile, VitalEntry, SimSession } from "./types";

// --- Mock Users ---
export const MOCK_USERS: UserProfile[] = [
  {
    id: "patient-1",
    name: "Alex Martinez",
    role: "PATIENT",
    therapistId: "clinician-1",
    avatar: "AM",
    createdAt: "2026-04-01T00:00:00Z",
  },
  {
    id: "patient-2",
    name: "Jordan Lee",
    role: "PATIENT",
    therapistId: "clinician-1",
    avatar: "JL",
    createdAt: "2026-04-05T00:00:00Z",
  },
  {
    id: "patient-3",
    name: "Sam Rivera",
    role: "PATIENT",
    therapistId: "clinician-1",
    avatar: "SR",
    createdAt: "2026-03-20T00:00:00Z",
  },
  {
    id: "patient-4",
    name: "Casey Morgan",
    role: "PATIENT",
    therapistId: "clinician-1",
    avatar: "CM",
    createdAt: "2026-04-10T00:00:00Z",
  },
  {
    id: "patient-5",
    name: "Taylor Brooks",
    role: "PATIENT",
    therapistId: "clinician-1",
    avatar: "TB",
    createdAt: "2026-03-15T00:00:00Z",
  },
  {
    id: "patient-6",
    name: "Morgan Chen",
    role: "PATIENT",
    therapistId: "clinician-1",
    avatar: "MC",
    createdAt: "2026-04-08T00:00:00Z",
  },
  {
    id: "patient-7",
    name: "Riley Thompson",
    role: "PATIENT",
    therapistId: "clinician-1",
    avatar: "RT",
    createdAt: "2026-03-28T00:00:00Z",
  },
  {
    id: "patient-8",
    name: "Avery Kim",
    role: "PATIENT",
    therapistId: "clinician-1",
    avatar: "AK",
    createdAt: "2026-04-12T00:00:00Z",
  },
  {
    id: "clinician-1",
    name: "Dr. Rivera",
    role: "CLINICIAN",
    avatar: "DR",
    createdAt: "2026-01-01T00:00:00Z",
  },
];

// --- Deterministic seeded PRNG (mulberry32) ---
// Ensures server and client produce identical "random" data (no hydration mismatch)
function createSeededRandom(seed: number) {
  let s = seed;
  return () => {
    s |= 0; s = s + 0x6D2B79F5 | 0;
    let t = Math.imul(s ^ s >>> 15, 1 | s);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

// Use a fixed reference date so server & client agree
const REFERENCE_DATE = new Date("2026-05-12T12:00:00");

// --- Generate 30 days of vitals for a patient ---
function generateVitals(userId: string, pattern: "improving" | "declining" | "stable" | "volatile"): VitalEntry[] {
  const vitals: VitalEntry[] = [];
  const triggers = ["family", "work", "social", "environmental", "financial", "loneliness"];
  const distortions = [
    "Catastrophizing",
    "All-or-Nothing Thinking",
    "Overgeneralization",
    "Emotional Reasoning",
    "Should Statements",
    null,
    null, // null = no distortion detected
  ];

  // Create a deterministic random generator seeded by the userId
  const seedNum = userId.split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const rand = createSeededRandom(seedNum);

  for (let day = 29; day >= 0; day--) {
    const date = new Date(REFERENCE_DATE);
    date.setDate(date.getDate() - day);

    let stress: number, sleep: number, craving: number, mood: number, routine: number;
    const progress = (30 - day) / 30; // 0 → 1

    switch (pattern) {
      case "improving":
        stress = Math.max(1, Math.round(8 - progress * 5 + (rand() * 2 - 1)));
        sleep = Math.min(10, Math.round(4 + progress * 4 + (rand() * 2 - 1)));
        craving = Math.max(1, Math.round(9 - progress * 6 + (rand() * 2 - 1)));
        mood = Math.min(10, Math.round(3 + progress * 5 + (rand() * 2 - 1)));
        routine = Math.max(1, Math.round(7 - progress * 4 + (rand() * 2 - 1)));
        break;
      case "declining":
        stress = Math.min(10, Math.round(3 + progress * 5 + (rand() * 2 - 1)));
        sleep = Math.max(1, Math.round(8 - progress * 5 + (rand() * 2 - 1)));
        craving = Math.min(10, Math.round(2 + progress * 6 + (rand() * 2 - 1)));
        mood = Math.max(1, Math.round(8 - progress * 5 + (rand() * 2 - 1)));
        routine = Math.min(10, Math.round(2 + progress * 5 + (rand() * 2 - 1)));
        break;
      case "volatile":
        const swing = Math.sin(day * 0.8) * 3;
        stress = Math.round(Math.max(1, Math.min(10, 5 + swing + (rand() * 3 - 1.5))));
        sleep = Math.round(Math.max(1, Math.min(10, 5 - swing + (rand() * 2 - 1))));
        craving = Math.round(Math.max(1, Math.min(10, 5 + swing * 0.8 + (rand() * 3 - 1.5))));
        mood = Math.round(Math.max(1, Math.min(10, 5 - swing * 0.5 + (rand() * 2 - 1))));
        routine = Math.round(Math.max(1, Math.min(10, 5 + Math.abs(swing) + (rand() * 2 - 1))));
        break;
      default: // stable
        stress = Math.round(Math.max(1, Math.min(10, 4 + (rand() * 2 - 1))));
        sleep = Math.round(Math.max(1, Math.min(10, 7 + (rand() * 2 - 1))));
        craving = Math.round(Math.max(1, Math.min(10, 3 + (rand() * 2 - 1))));
        mood = Math.round(Math.max(1, Math.min(10, 7 + (rand() * 2 - 1))));
        routine = Math.round(Math.max(1, Math.min(10, 3 + (rand() * 2 - 1))));
    }

    // Clamp all values
    stress = Math.max(1, Math.min(10, stress));
    sleep = Math.max(1, Math.min(10, sleep));
    craving = Math.max(1, Math.min(10, craving));
    mood = Math.max(1, Math.min(10, mood));
    routine = Math.max(1, Math.min(10, routine));

    vitals.push({
      id: `vitals-${userId}-${day}`,
      userId,
      stressLevel: stress,
      sleepHours: Math.round((sleep / 10) * 8 * 10) / 10, // Convert quality to hours (max 8)
      sleepQuality: sleep,
      cravingIntensity: craving,
      routineDisruption: routine,
      moodScore: mood,
      identifiedTrigger: stress > 6 ? triggers[Math.floor(rand() * triggers.length)] : undefined,
      identifiedDistortion: stress > 5 ? (distortions[Math.floor(rand() * distortions.length)] ?? undefined) : undefined,
      createdAt: date.toISOString(),
    });
  }

  return vitals;
}

// --- All Mock Vitals (30 days per patient) ---
export const MOCK_VITALS: VitalEntry[] = [
  ...generateVitals("patient-1", "improving"),
  ...generateVitals("patient-2", "declining"),
  ...generateVitals("patient-3", "stable"),
  ...generateVitals("patient-4", "volatile"),
  ...generateVitals("patient-5", "improving"),
  ...generateVitals("patient-6", "stable"),
  ...generateVitals("patient-7", "declining"),
  ...generateVitals("patient-8", "volatile"),
];

// --- Mock Simulation Sessions ---
export const MOCK_SIMULATIONS: SimSession[] = [
  {
    id: "sim-1",
    userId: "patient-1",
    scenarioType: "family_conflict",
    scenarioPrompt: "Going to Thanksgiving. Uncle John always offers me a beer and mocks me for being sober.",
    resilienceScore: 78,
    aiFeedback: "Great job setting a firm boundary! You used the DEAR MAN technique effectively. Tip: Next time, avoid J.A.D.E. (Justify, Argue, Defend, Explain). A simple 'No thanks, I'm good' is enough.",
    transcript: "...",
    completedAt: "2026-05-08T14:30:00Z",
  },
  {
    id: "sim-2",
    userId: "patient-1",
    scenarioType: "peer_pressure",
    scenarioPrompt: "My old college roommate is in town. He wants to go to our old bar 'just for wings.'",
    resilienceScore: 62,
    aiFeedback: "You suggested an alternative location (coffee shop), which is excellent harm reduction. However, you wavered when he insisted. Practice the 'broken record' technique — calmly repeat your boundary without escalating.",
    transcript: "...",
    completedAt: "2026-05-10T10:15:00Z",
  },
  {
    id: "sim-3",
    userId: "patient-2",
    scenarioType: "job_interview",
    scenarioPrompt: "I have a big interview tomorrow and I'm terrified they'll find out about my past.",
    resilienceScore: 45,
    aiFeedback: "You showed strong emotional awareness but fell into 'catastrophizing' — assuming the worst outcome. Let's practice cognitive restructuring: What evidence do you have that they will find out? What's the most realistic scenario?",
    transcript: "...",
    completedAt: "2026-05-11T09:00:00Z",
  },
  {
    id: "sim-4",
    userId: "patient-4",
    scenarioType: "environmental_trigger",
    scenarioPrompt: "I drive past my old dealer's house every day on the way to work.",
    resilienceScore: 71,
    aiFeedback: "Planning an alternate route is a strong proactive strategy. You also identified the 'urge surfing' technique correctly. Your relapse prevention plan is solid — keep practicing.",
    transcript: "...",
    completedAt: "2026-05-09T16:45:00Z",
  },
  {
    id: "sim-5",
    userId: "patient-3",
    scenarioType: "relationship_conflict",
    scenarioPrompt: "My partner said if I really loved them I would be over this by now.",
    resilienceScore: 55,
    aiFeedback: "This is a tough one. You recognized the guilt trip but struggled to articulate your needs. Let's practice: 'I love you AND my recovery is a process. I need your patience, not an ultimatum.' That's the DBT 'AND' instead of 'BUT' technique.",
    transcript: "...",
    completedAt: "2026-05-07T11:20:00Z",
  },
];

// --- Helper Functions ---
export function getPatientVitals(userId: string): VitalEntry[] {
  return MOCK_VITALS.filter((v) => v.userId === userId).sort(
    (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
  );
}

export function getPatientSimulations(userId: string): SimSession[] {
  return MOCK_SIMULATIONS.filter((s) => s.userId === userId);
}

export function getPatients(): UserProfile[] {
  return MOCK_USERS.filter((u) => u.role === "PATIENT");
}

export function getUserById(id: string): UserProfile | undefined {
  return MOCK_USERS.find((u) => u.id === id);
}

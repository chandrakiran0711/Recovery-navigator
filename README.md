# Armada Recovery Intelligence Platform: Project Navigator

> A premium, high-impact clinical platform designed to elevate the user experience and engineering standards in addiction recovery.

![Armada Recovery Banner](https://via.placeholder.com/1200x400/0f172a/38bdf8?text=Armada+Recovery+Intelligence+Platform)

## Overview

Project Navigator is an advanced Next.js web application built as an internship evaluation project for Armada Recovery. It demonstrates deep technical skill, clinical empathy, and modern UI/UX principles. The platform features a dual-role interface (Patient and Clinician) focused on proactive relapse prevention, emotional regulation, and real-time crisis intervention.

The application leverages a sophisticated "Deep Ocean" glassmorphism design system to deliver a visually stunning, premium experience that builds trust and engagement.

## 🚀 Key Features

### Patient Portal
*   **Sobriety Streak Tracker:** An animated counter with milestone badges (Day 1 to 1 Year) and motivational messaging.
*   **Daily Check-in & Anchor AI:** A daily prompt linking to "Anchor AI," a real-time CBT/DBT copilot that tracks vitals (sleep, stress, cravings) and detects cognitive distortions.
*   **Mood Heatmap Calendar:** A GitHub-contribution-style calendar providing a 35-day visual history of emotional patterns, clickable for detailed daily vital breakdowns.
*   **Recovery Journal:** A guided journaling tool with structured CBT prompts (Gratitude, Reflection, Coping, Self-Compassion) and mood before/after tracking.
*   **Support Network:** One-tap emergency contacts and 24/7 crisis lines (988, SAMHSA) for immediate intervention.
*   **Immersive Crisis Mode:** A standalone, full-screen `/breathe` route with 4-7-8 breathing animations, calming affirmations, and direct hotlines, designed to reduce cognitive load during panic.
*   **Resilience Forge:** An AI-driven relapse scenario simulator where users practice navigating triggers (e.g., family conflict, peer pressure) in a safe environment.

### Clinician Omni-View
*   **Patient Dashboard:** A comprehensive overview of patient progress, including calculated risk scores and recent vitals trends.

## 🧠 Clinical Use Cases & Algorithms

The platform is driven by several backend and frontend logic engines designed to simulate a real-world digital therapeutics product:

### 1. Risk Vectoring Engine (`src/lib/risk-engine.ts`)
Calculates a real-time relapse risk score (0-100) using a weighted algorithm based on the last 7 days of patient vitals:
*   **Stress (25%):** High stress heavily impacts the risk score.
*   **Sleep Quality (25%):** Poor sleep compounds emotional instability.
*   **Cravings (30%):** The strongest predictor of immediate relapse risk.
*   **Routine Disruption (20%):** Lack of structure often precedes behavioral relapse.
*   *(Provides status badges: Low, Medium, High, or Critical Risk)*

### 2. Distortion Catcher Algorithm
During check-ins, the AI agent uses targeted prompt engineering to detect specific CBT cognitive distortions (e.g., *Catastrophizing, All-or-Nothing Thinking, Emotional Reasoning*). The system automatically tags the patient's timeline with these distortions so clinicians can address them in therapy.

### 3. Vitals Extraction Pipeline
The "Anchor AI" chat doesn't just offer conversation; it acts as a data intake mechanism. It is designed to seamlessly extract clinical metrics (Mood 1-10, Sleep Hours, Trigger identification) from natural language conversations and log them directly into the patient's record.

### 4. Relapse Simulation Scoring (Resilience Forge)
Simulates high-risk environments (e.g., a stressful job interview, an old friend offering a drink). The system grades the patient's typed response on boundary-setting efficacy and assigns a Resilience Score, providing immediate DBT-informed feedback (e.g., suggesting the DEAR MAN technique).

## 🛠️ Technology Stack

*   **Framework:** [Next.js 14+](https://nextjs.org/) (App Router)
*   **Language:** [TypeScript](https://www.typescriptlang.org/)
*   **Styling:** [Tailwind CSS](https://tailwindcss.com/) with a custom "Deep Ocean" glassmorphism theme via CSS variables.
*   **Animations:** [Framer Motion](https://www.framer.com/motion/)
*   **Icons:** [Lucide React](https://lucide.dev/)
*   **Data Mocking:** Deterministic in-memory mock engine (`src/lib/seed-data.ts`) using a seeded PRNG to ensure server/client hydration consistency.

## 🏗️ Architecture & Implementation Details

*   **Authentication Flow:** Currently implemented as a multi-step, animated role-selection flow (demo mode). *Ready for migration to NextAuth.js/Clerk.*
*   **Hydration Safety:** All client-side random generation and date-dependent rendering are safely encapsulated in `useEffect` hooks and deterministic PRNGs to prevent Next.js hydration mismatches.
*   **Clinical Logic:** Includes a Vitals Engine, Distortion Catcher, and Risk Vectoring algorithms to provide meaningful feedback.
*   **Routing:** Clean separation between global portal routes (`/login`, `/breathe`) and role-specific layouts (`/patient/*`, `/clinician/*`).

## 💻 Running Locally

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/yourusername/armada-recovery-navigator.git
    cd armada-recovery-navigator
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Run the development server:**
    ```bash
    npm run dev
    ```

4.  **Open the application:**
    Navigate to [http://localhost:3000](http://localhost:3000) in your browser. The root URL automatically redirects to the `/login` flow.

## 🗺️ Application Routes

*   `/login` - Role selection and authentication.
*   `/patient` - Main patient dashboard.
*   `/patient/anchor` - Anchor AI interaction.
*   `/patient/forge` - Resilience Forge scenarios.
*   `/patient/vitals` - Detailed vitals analytics.
*   `/patient/mood` - 35-day Mood Calendar.
*   `/patient/journal` - CBT-guided Recovery Journal.
*   `/patient/network` - Emergency Support Network.
*   `/breathe` - Immersive crisis mitigation exercise.
*   `/clinician` - Clinician overview dashboard.

---
*Built to demonstrate engineering excellence and clinical empathy for Armada Recovery.*

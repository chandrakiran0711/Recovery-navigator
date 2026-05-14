# Armada Recovery Intelligence Platform: Project Navigator

> A premium, high-impact clinical platform designed to elevate the user experience and engineering standards in addiction recovery.

![Armada Recovery Banner](https://via.placeholder.com/1200x400/0f172a/38bdf8?text=Armada+Recovery+Intelligence+Platform)

## Overview

Project Navigator is an advanced Next.js web application built as an internship evaluation project for Armada Recovery. It demonstrates deep technical skill, clinical empathy, and modern UI/UX principles. The platform features a dual-role interface (Patient and Clinician) focused on proactive relapse prevention, emotional regulation, and real-time crisis intervention.

The application leverages a sophisticated "Deep Ocean" glassmorphism design system to deliver a visually stunning, premium experience that builds trust and engagement.

## 🎥 Demo

See the platform in action:

**Patient Dashboard & Core Features**
![Patient Dashboard Demo](./public/demo/patient_dashboard_demo.webp)

**Clinician View & Resilience Forge**
![Clinician & Forge Demo](./public/demo/features_forge_clinician.webp)

## 🚀 Features & Clinical Use Cases

### 🛡️ Patient Portal (Digital Therapeutics)

**1. Anchor AI: The Real-Time CBT/DBT Copilot**
*   **Feature:** A conversational AI interface that patients engage with for daily check-ins.
*   **Clinical Use Case (Vitals Extraction & Distortion Catching):** Rather than filling out sterile medical forms, patients chat naturally with an empathetic AI. The system runs background NLP prompts to extract hidden clinical metrics (sleep quality, craving intensity, stress) and automatically tags cognitive distortions (like *Catastrophizing* or *All-or-Nothing Thinking*) to alert the clinician.

**2. Resilience Forge: Relapse Scenario Simulator**
*   **Feature:** An interactive simulator that places the patient in high-risk environments (e.g., a stressful job interview, an old friend offering a drink at a bar).
*   **Clinical Use Case (Inoculation Training & Scoring):** Patients practice boundary-setting in a safe, low-stakes environment. The system analyzes their typed responses and assigns a "Resilience Score," offering immediate, DBT-informed feedback (such as utilizing the *DEAR MAN* communication technique).

**3. Immersive Crisis Mitigation Mode (`/breathe`)**
*   **Feature:** A distraction-free, full-screen breathing module accessible from anywhere in the app via a prominent "Crisis? Breathe Now" button.
*   **Clinical Use Case (Panic Downregulation):** When a patient is experiencing extreme cravings or panic, cognitive load must be minimized. This route strips away all navigation menus, offering a guided 4-7-8 breathing animation, grounding affirmations, and one-tap emergency dialing to prevent immediate relapse.

**4. Clinical Sobriety & Milestone Tracker**
*   **Feature:** An animated day-counter that tracks continuous sobriety, complete with milestone badges (Day 1, 1 Week, 1 Month, up to 1 Year) and progress bars.
*   **Clinical Use Case (Dopaminergic Reward):** Visualizing progress leverages the brain's reward system. By emphasizing the progress toward the *next* upcoming milestone rather than just the total days, the app keeps patients motivated during the difficult early stages of neuroplastic healing.

**5. Mood Heatmap Analytics**
*   **Feature:** A GitHub-style contribution calendar displaying 35 days of emotional data, color-coded from "Great" (green) to "Crisis" (red). Clicking a day reveals detailed ring gauges for stress, sleep, and cravings.
*   **Clinical Use Case (Pattern Recognition):** Patients and clinicians can instantly spot macro-trends (e.g., "Mondays always trigger high cravings"). This turns abstract feelings into concrete data, validating the patient's experience and guiding therapy sessions.

**6. CBT-Guided Recovery Journal**
*   **Feature:** A journaling space offering randomized, clinical prompts across four categories: Gratitude, Reflection, Coping, and Self-Compassion. It enforces tracking mood on a 1-10 scale before and after writing.
*   **Clinical Use Case (Cognitive Restructuring):** Journaling is a core component of CBT. By logging "Mood Before" and "Mood After", the application actively proves to the patient that the coping mechanism is working, reinforcing positive psychological habits.

**7. Emergency Support Network**
*   **Feature:** A curated list of personal contacts (Therapist, Sponsor, Family) and national hotlines.
*   **Clinical Use Case (Crisis Accessibility):** In a moment of severe distress, fumbling through a phone's contacts is dangerous. This feature provides one-tap call/text access to the patient's exact safety net.

### 🩺 Clinician Omni-View (Provider Tooling)

**1. Risk Vectoring Engine & Triage Dashboard**
*   **Feature:** A master dashboard sorting patients by their immediate relapse risk, showing trend lines and identified cognitive distortions.
*   **Clinical Use Case (Proactive Intervention):** Instead of waiting for a weekly appointment, clinicians see a real-time risk score (0-100). The underlying algorithm weights recent vitals heavily: Cravings (30%), Stress (25%), Sleep (25%), and Routine Disruption (20%). This allows providers to proactively reach out to patients who are entering the "Critical Risk" zone *before* a relapse occurs.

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

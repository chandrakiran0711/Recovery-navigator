"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Swords, Send, Loader2, RotateCcw, Trophy, ArrowRight, Star, Target, TrendingUp } from "lucide-react";
import ChatBubble from "@/components/ui/ChatBubble";
import GlassCard from "@/components/ui/GlassCard";
import GlowButton from "@/components/ui/GlowButton";
import { SCENARIO_CATEGORIES, ScenarioCategory } from "@/lib/types";

type Stage = "setup" | "simulation" | "results";

interface SimMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  characterName?: string;
}

interface SimResult {
  resilienceScore: number;
  overall: string;
  strength: string;
  improvement: string;
  dbtSkill: string;
}

// Demo simulation responses per category
const DEMO_SIMULATIONS: Record<string, { character: string; responses: string[]; result: SimResult }> = {
  family_conflict: {
    character: "Uncle John",
    responses: [
      "Hey! There you are! Man, it's been ages. Come on, let me grab you a beer — it's Thanksgiving for crying out loud!",
      "Oh come on, one beer isn't gonna hurt anybody. You're being dramatic. What, you think you're better than the rest of us now?",
      "Look, I'm just trying to include you. Everyone else is having a good time. Don't be such a buzzkill. Your mom even said she's worried about you being so uptight lately.",
      "Fine, fine. But you know, back in my day we didn't need all this 'recovery' stuff. We just toughed it out. You're stronger than you think.",
      "*Uncle John shrugs and walks away, muttering* Kids these days...",
    ],
    result: {
      resilienceScore: 0,
      overall: "",
      strength: "You maintained your boundary without escalating the conflict.",
      improvement: "Try not to J.A.D.E. (Justify, Argue, Defend, Explain). A simple 'No thanks, I'm good' repeated calmly is more powerful than any explanation.",
      dbtSkill: "DEAR MAN (Describe, Express, Assert, Reinforce, Mindful, Appear confident, Negotiate)",
    },
  },
  peer_pressure: {
    character: "Marcus (Old Friend)",
    responses: [
      "Bro! Long time no see! We're heading to O'Malley's tonight — the whole crew is going. You in?",
      "Come on, you don't have to drink. Just come hang out! We miss you, man. You've been MIA for months. We'll just get wings.",
      "Look, I respect your thing, but honestly it feels like you're avoiding us. Are we not good enough for you anymore? Just come for one hour.",
      "Alright, I hear you. Coffee shop it is... but you're buying since you're making me drink lattes like a fancy person. *laughs*",
    ],
    result: {
      resilienceScore: 0,
      overall: "",
      strength: "You suggested an alternative meeting place, which is a strong harm reduction strategy.",
      improvement: "Practice the 'broken record' technique: calmly repeat your boundary without over-explaining or getting defensive.",
      dbtSkill: "Urge Surfing + Alternative Planning",
    },
  },
  job_interview: {
    character: "Interviewer (Ms. Chen)",
    responses: [
      "Thank you for coming in today. Your resume looks impressive. Can you tell me about the gap in your employment history from 2024 to 2025?",
      "I see. And how would you handle high-pressure situations in this role? We have some tight deadlines.",
      "That's insightful. One last question — our team sometimes goes out for happy hours. How does that work for you?",
      "Thank you for being so open with me. That actually shows a lot of maturity and self-awareness. We value resilience here.",
    ],
    result: {
      resilienceScore: 0,
      overall: "",
      strength: "You were honest without oversharing. You framed recovery as a strength.",
      improvement: "Watch for 'catastrophizing' — assuming they'll judge you. Most interviewers care about reliability, not your past.",
      dbtSkill: "Cognitive Restructuring (CBT) — Replace 'They'll find out and reject me' with 'I can share what's relevant with confidence'",
    },
  },
  relationship_conflict: {
    character: "Partner (Jamie)",
    responses: [
      "I don't understand why you still need to go to meetings. It's been months. Aren't you over it by now?",
      "I just feel like you're choosing recovery over us. Every weekend it's meetings, therapy, more meetings. When do WE get time?",
      "I'm not trying to be unsupportive, but sometimes I feel like I'm dating a project, not a person. Can't things just be... normal?",
      "*sighs* Okay. I hear you. I just miss how things were before all this. But I guess... those times weren't actually that great, were they?",
    ],
    result: {
      resilienceScore: 0,
      overall: "",
      strength: "You validated your partner's feelings while maintaining your recovery boundaries.",
      improvement: "Use the DBT 'AND' instead of 'BUT' technique: 'I love you AND my recovery is non-negotiable' instead of 'I love you BUT I need to go to meetings.'",
      dbtSkill: "Radical Acceptance + GIVE skill (Gentle, Interested, Validate, Easy manner)",
    },
  },
  environmental_trigger: {
    character: "Inner Voice",
    responses: [
      "*You're driving home from work. The GPS reroutes you through your old neighborhood. You see the familiar corner store. Your palms get sweaty.* 'Just drive past. Don't even look.'",
      "*You're at the red light. You can see the alley. Memories flood back — the relief, the escape, the numbness.* 'You could just stop for a second. No one would know.'",
      "*The light turns green. Your foot hovers between the gas and the turn signal.* 'You've been so stressed lately. You deserve a break. Just this once...'",
      "*You take the highway ramp instead. The voice fades. Your heart is pounding but you're heading home.* '...You're stronger than you were. Remember that.'",
    ],
    result: {
      resilienceScore: 0,
      overall: "",
      strength: "You identified the urge without acting on it. You physically removed yourself from the trigger environment.",
      improvement: "Pre-plan your route to avoid trigger areas. Have a 'crisis playlist' or a friend you can call during high-risk drives.",
      dbtSkill: "Urge Surfing + TIPP (Temperature, Intense exercise, Paced breathing, Progressive relaxation)",
    },
  },
};

export default function ForgePage() {
  const [stage, setStage] = useState<Stage>("setup");
  const [selectedCategory, setSelectedCategory] = useState<ScenarioCategory | null>(null);
  const [userPrompt, setUserPrompt] = useState("");
  const [messages, setMessages] = useState<SimMessage[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [turnCount, setTurnCount] = useState(0);
  const [result, setResult] = useState<SimResult | null>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const startSimulation = () => {
    if (!selectedCategory) return;
    const sim = DEMO_SIMULATIONS[selectedCategory];

    setStage("simulation");
    setMessages([
      {
        id: "sys-0",
        role: "assistant",
        content: sim.responses[0],
        characterName: sim.character,
      },
    ]);
    setTurnCount(0);
  };

  const handleSend = async () => {
    if (!input.trim() || isLoading || !selectedCategory) return;

    const userMsg: SimMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: input.trim(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    const newTurn = turnCount + 1;
    setTurnCount(newTurn);

    await new Promise((resolve) => setTimeout(resolve, 1200 + Math.random() * 800));

    const sim = DEMO_SIMULATIONS[selectedCategory];

    if (newTurn >= sim.responses.length) {
      // Simulation complete — show results
      const score = Math.round(55 + Math.random() * 35);
      const finalResult: SimResult = {
        ...sim.result,
        resilienceScore: score,
        overall: `You completed the "${SCENARIO_CATEGORIES[selectedCategory].label}" scenario with a resilience score of ${score}/100. ${score >= 70 ? "Strong performance!" : "Good effort — there's room to grow."}`,
      };
      setResult(finalResult);
      setStage("results");
    } else {
      const aiMsg: SimMessage = {
        id: `ai-${Date.now()}`,
        role: "assistant",
        content: sim.responses[newTurn],
        characterName: sim.character,
      };
      setMessages((prev) => [...prev, aiMsg]);
    }

    setIsLoading(false);
  };

  const reset = () => {
    setStage("setup");
    setSelectedCategory(null);
    setUserPrompt("");
    setMessages([]);
    setInput("");
    setTurnCount(0);
    setResult(null);
  };

  return (
    <div className="flex flex-col h-screen">
      {/* Header */}
      <div className="glass-panel border-t-0 border-x-0 px-6 py-4 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center">
          <Swords className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="text-white font-semibold">Resilience Forge</h1>
          <p className="text-xs text-slate-500">
            {stage === "setup" && "Choose a scenario to practice"}
            {stage === "simulation" && `In Simulation • Turn ${turnCount + 1}`}
            {stage === "results" && "Simulation Complete"}
          </p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        <AnimatePresence mode="wait">
          {/* ========== SETUP STAGE ========== */}
          {stage === "setup" && (
            <motion.div
              key="setup"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="p-8 max-w-3xl mx-auto space-y-8"
            >
              <div className="text-center space-y-3">
                <h2 className="text-2xl font-bold text-white">Choose Your Scenario</h2>
                <p className="text-slate-400">
                  Select a trigger category to practice your recovery skills in a safe, simulated environment.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {(Object.entries(SCENARIO_CATEGORIES) as [ScenarioCategory, typeof SCENARIO_CATEGORIES[ScenarioCategory]][]).map(
                  ([key, cat]) => (
                    <GlassCard
                      key={key}
                      onClick={() => setSelectedCategory(key)}
                      className={`${
                        selectedCategory === key
                          ? "!border-purple-500/50 !shadow-[0_0_20px_rgba(168,85,247,0.2)]"
                          : ""
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <span className="text-2xl">{cat.emoji}</span>
                        <div>
                          <h3 className="text-white font-semibold">{cat.label}</h3>
                          <p className="text-slate-500 text-sm mt-1">{cat.description}</p>
                        </div>
                      </div>
                    </GlassCard>
                  )
                )}
              </div>

              {selectedCategory && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="space-y-4"
                >
                  <textarea
                    value={userPrompt}
                    onChange={(e) => setUserPrompt(e.target.value)}
                    placeholder={`Describe your specific situation... e.g., "${SCENARIO_CATEGORIES[selectedCategory].description}"`}
                    className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-purple-500/50 text-sm resize-none h-24"
                  />
                  <div className="flex justify-center">
                    <GlowButton onClick={startSimulation} className="!bg-gradient-to-r !from-purple-500 !to-pink-600">
                      Start Simulation <ArrowRight className="w-4 h-4" />
                    </GlowButton>
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}

          {/* ========== SIMULATION STAGE ========== */}
          {stage === "simulation" && (
            <motion.div
              key="simulation"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col h-full"
            >
              {/* Simulation Info Bar */}
              <div className="px-6 py-2 bg-purple-500/10 border-b border-purple-500/20 flex items-center gap-2">
                <Target className="w-4 h-4 text-purple-400" />
                <span className="text-xs text-purple-300">
                  You are practicing: <strong>{selectedCategory && SCENARIO_CATEGORIES[selectedCategory].label}</strong>
                  {" "}• Respond naturally — the AI will evaluate your coping skills
                </span>
              </div>

              {/* Chat */}
              <div className="flex-1 overflow-y-auto px-6 py-4 space-y-2">
                {messages.map((msg) => (
                  <ChatBubble
                    key={msg.id}
                    role={msg.role}
                    content={msg.content}
                    avatar={msg.role === "user" ? "You" : msg.characterName?.charAt(0) || "?"}
                  />
                ))}
                {isLoading && (
                  <ChatBubble role="assistant" content="" isStreaming avatar="?" />
                )}
                <div ref={chatEndRef} />
              </div>

              {/* Input */}
              <div className="glass-panel border-b-0 border-x-0 px-6 py-4">
                <form
                  onSubmit={(e) => { e.preventDefault(); handleSend(); }}
                  className="flex items-center gap-3"
                >
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="How do you respond?"
                    className="flex-1 bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-purple-500/50 text-sm"
                    disabled={isLoading}
                  />
                  <GlowButton
                    type="submit"
                    disabled={!input.trim() || isLoading}
                    className="!bg-gradient-to-r !from-purple-500 !to-pink-600 !rounded-xl !px-4"
                  >
                    {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
                  </GlowButton>
                </form>
              </div>
            </motion.div>
          )}

          {/* ========== RESULTS STAGE ========== */}
          {stage === "results" && result && (
            <motion.div
              key="results"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-8 max-w-2xl mx-auto space-y-6"
            >
              {/* Score */}
              <div className="text-center space-y-4">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", delay: 0.3 }}
                  className="inline-flex items-center justify-center"
                >
                  <div className="w-32 h-32 rounded-full border-4 flex flex-col items-center justify-center"
                    style={{
                      borderColor: result.resilienceScore >= 70 ? "#22c55e" : result.resilienceScore >= 50 ? "#f59e0b" : "#ef4444",
                      boxShadow: `0 0 40px ${result.resilienceScore >= 70 ? "#22c55e30" : result.resilienceScore >= 50 ? "#f59e0b30" : "#ef444430"}`,
                    }}
                  >
                    <Trophy className="w-6 h-6 mb-1" style={{ color: result.resilienceScore >= 70 ? "#22c55e" : result.resilienceScore >= 50 ? "#f59e0b" : "#ef4444" }} />
                    <span className="text-3xl font-bold text-white">{result.resilienceScore}</span>
                    <span className="text-[10px] text-slate-500 uppercase tracking-wider">/ 100</span>
                  </div>
                </motion.div>
                <h2 className="text-2xl font-bold text-white">Simulation Complete</h2>
                <p className="text-slate-400 text-sm">{result.overall}</p>
              </div>

              {/* Feedback Cards */}
              <div className="space-y-4">
                <GlassCard hoverable={false} className="!border-l-4 !border-l-emerald-500">
                  <div className="flex items-start gap-3">
                    <Star className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs text-emerald-400 font-semibold uppercase tracking-wider mb-1">Strength</p>
                      <p className="text-slate-300 text-sm">{result.strength}</p>
                    </div>
                  </div>
                </GlassCard>

                <GlassCard hoverable={false} className="!border-l-4 !border-l-amber-500">
                  <div className="flex items-start gap-3">
                    <TrendingUp className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs text-amber-400 font-semibold uppercase tracking-wider mb-1">Area to Improve</p>
                      <p className="text-slate-300 text-sm">{result.improvement}</p>
                    </div>
                  </div>
                </GlassCard>

                <GlassCard hoverable={false} className="!border-l-4 !border-l-purple-500">
                  <div className="flex items-start gap-3">
                    <Swords className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs text-purple-400 font-semibold uppercase tracking-wider mb-1">DBT Skill Referenced</p>
                      <p className="text-slate-300 text-sm">{result.dbtSkill}</p>
                    </div>
                  </div>
                </GlassCard>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-center gap-4 pt-4">
                <GlowButton variant="ghost" onClick={reset}>
                  <RotateCcw className="w-4 h-4" /> Try Another
                </GlowButton>
                <GlowButton onClick={reset} className="!bg-gradient-to-r !from-purple-500 !to-pink-600">
                  Practice Again
                </GlowButton>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

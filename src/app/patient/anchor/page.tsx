"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Send, Anchor, Loader2, Wind, Sparkles } from "lucide-react";
import ChatBubble from "@/components/ui/ChatBubble";
import MetricGauge from "@/components/ui/MetricGauge";
import DistortionAlert from "@/components/patient/DistortionAlert";
import GlassCard from "@/components/ui/GlassCard";
import GlowButton from "@/components/ui/GlowButton";
import Link from "next/link";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  metadata?: {
    vitals?: {
      stressLevel: number;
      sleepQuality: number;
      cravingIntensity: number;
      moodScore: number;
    };
    distortion?: string | null;
    crisisDetected?: boolean;
    suggestedExercise?: string | null;
  };
}

// Simulated AI responses for demo (when no API key is configured)
const DEMO_RESPONSES: Record<string, { response: string; vitals: Message["metadata"]; }> = {
  default: {
    response: "I hear you. Thank you for sharing that with me — it takes courage. Let's take a moment to sit with what you're feeling.\n\nRemember, every feeling is temporary, like a wave. You've ridden waves like this before. What's one small thing that brought you comfort this week?",
    vitals: {
      vitals: { stressLevel: 5, sleepQuality: 6, cravingIntensity: 4, moodScore: 5 },
      distortion: null,
      crisisDetected: false,
      suggestedExercise: null,
    },
  },
  stress: {
    response: "It sounds like you're carrying a lot right now, and that stress is really weighing on you. Your body is telling you something important.\n\nLet's try a quick grounding exercise: Name 5 things you can see right now, 4 you can touch, 3 you can hear, 2 you can smell, and 1 you can taste. This is the '5-4-3-2-1' technique from DBT — it brings you back to the present moment.\n\nYour therapist should know about this stress level. Can you bring this up in your next session?",
    vitals: {
      vitals: { stressLevel: 8, sleepQuality: 4, cravingIntensity: 6, moodScore: 3 },
      distortion: "Catastrophizing",
      crisisDetected: false,
      suggestedExercise: "5-4-3-2-1 Grounding",
    },
  },
  sleep: {
    response: "Not getting enough sleep is really tough, and it can amplify everything else — stress, cravings, mood swings. You're not imagining it; sleep deprivation literally changes your brain chemistry.\n\nHere's something to try tonight: the 4-7-8 breathing technique. Breathe in for 4 seconds, hold for 7, breathe out slowly for 8. It activates your parasympathetic nervous system.\n\nWould you like me to guide you through it right now?",
    vitals: {
      vitals: { stressLevel: 6, sleepQuality: 2, cravingIntensity: 5, moodScore: 4 },
      distortion: null,
      crisisDetected: false,
      suggestedExercise: "4-7-8 Breathing",
    },
  },
  craving: {
    response: "🛑 I hear that the cravings are really strong right now. First — you reached out instead of acting on it, and that is HUGE. That's your recovery muscles working.\n\nLet's try 'Urge Surfing' together: Imagine the craving is a wave in the ocean. It will rise, it will peak, and it WILL come back down. You don't need to fight it — just ride it. Notice where you feel it in your body. Describe it. Give it a color.\n\nThe average craving lasts 15-20 minutes. You can do this. And remember — call 988 if you need immediate support.",
    vitals: {
      vitals: { stressLevel: 9, sleepQuality: 3, cravingIntensity: 9, moodScore: 2 },
      distortion: "All-or-Nothing Thinking",
      crisisDetected: true,
      suggestedExercise: "Urge Surfing",
    },
  },
  family: {
    response: "Family dynamics can be one of the most challenging triggers. It's completely valid to feel conflicted about people you love who also cause you pain.\n\nI noticed some 'should statements' in what you said — 'I should be over this' or 'they should understand.' In CBT, we call these cognitive distortions. The truth? Recovery is non-linear, and your family's understanding is not a prerequisite for YOUR healing.\n\nHave you tried the 'DEAR MAN' technique? It's a DBT skill for setting boundaries while maintaining the relationship.",
    vitals: {
      vitals: { stressLevel: 7, sleepQuality: 5, cravingIntensity: 5, moodScore: 4 },
      distortion: "Should Statements",
      crisisDetected: false,
      suggestedExercise: "DEAR MAN Boundary Setting",
    },
  },
};

function getResponseKey(message: string): string {
  const lower = message.toLowerCase();
  if (lower.includes("crav") || lower.includes("urge") || lower.includes("want to use") || lower.includes("drink")) return "craving";
  if (lower.includes("sleep") || lower.includes("tired") || lower.includes("insomnia") || lower.includes("exhausted")) return "sleep";
  if (lower.includes("stress") || lower.includes("anxious") || lower.includes("overwhelm") || lower.includes("panic")) return "stress";
  if (lower.includes("family") || lower.includes("mom") || lower.includes("dad") || lower.includes("brother") || lower.includes("sister") || lower.includes("uncle")) return "family";
  return "default";
}

export default function AnchorAIPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content: "Hey there 💙 I'm Anchor, your recovery companion. I'm here to listen, help you process what you're feeling, and practice coping skills together.\n\nHow are you doing right now? You can tell me anything — about your day, your sleep, your stress, or just vent. I'll help make sense of it.",
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [latestVitals, setLatestVitals] = useState<Message["metadata"] | null>(null);
  const [showCrisis, setShowCrisis] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      role: "user",
      content: input.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    // Simulate AI processing delay
    await new Promise((resolve) => setTimeout(resolve, 1500 + Math.random() * 1000));

    const key = getResponseKey(userMsg.content);
    const demo = DEMO_RESPONSES[key];

    const aiMsg: Message = {
      id: `ai-${Date.now()}`,
      role: "assistant",
      content: demo.response,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      metadata: demo.vitals,
    };

    setMessages((prev) => [...prev, aiMsg]);
    setLatestVitals(demo.vitals);
    setShowCrisis(demo.vitals?.crisisDetected || false);
    setIsLoading(false);
  };

  return (
    <div className="flex h-screen">
      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Chat Header */}
        <div className="glass-panel border-t-0 border-x-0 px-6 py-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sky-500 to-blue-600 flex items-center justify-center">
            <Anchor className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-white font-semibold flex items-center gap-2">
              Anchor AI
              <Sparkles className="w-4 h-4 text-sky-400" />
            </h1>
            <p className="text-xs text-slate-500">CBT/DBT Recovery Companion • Always here for you</p>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-2">
          {messages.map((msg) => (
            <div key={msg.id}>
              <ChatBubble
                role={msg.role}
                content={msg.content}
                timestamp={msg.timestamp}
                avatar={msg.role === "user" ? "AM" : "⚓"}
              />
              {/* Show distortion alert after AI message if detected */}
              {msg.role === "assistant" && msg.metadata?.distortion && (
                <div className="ml-12 mt-2 mb-4 max-w-[75%]">
                  <DistortionAlert distortion={msg.metadata.distortion} />
                </div>
              )}
              {/* Show crisis banner */}
              {msg.role === "assistant" && msg.metadata?.crisisDetected && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="ml-12 mt-2 mb-4 max-w-[75%]"
                >
                  <Link href="/breathe">
                    <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 flex items-center gap-3 cursor-pointer hover:bg-red-500/20 transition-colors">
                      <Wind className="w-6 h-6 text-red-400 animate-pulse" />
                      <div>
                        <p className="text-red-400 font-semibold text-sm">Breathe With Me</p>
                        <p className="text-red-300/70 text-xs">Click here for a guided breathing exercise right now.</p>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              )}
            </div>
          ))}
          {isLoading && (
            <ChatBubble
              role="assistant"
              content=""
              isStreaming={true}
              avatar="⚓"
            />
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Input Area */}
        <div className="glass-panel border-b-0 border-x-0 px-6 py-4">
          <form
            onSubmit={(e) => { e.preventDefault(); handleSend(); }}
            className="flex items-center gap-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Tell me how you're feeling..."
              className="flex-1 bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-sky-500/50 focus:ring-1 focus:ring-sky-500/20 transition-colors text-sm"
              disabled={isLoading}
            />
            <GlowButton
              type="submit"
              disabled={!input.trim() || isLoading}
              size="md"
              className="!rounded-xl !px-4"
            >
              {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
            </GlowButton>
          </form>
          <p className="text-[10px] text-slate-600 mt-2 text-center">
            Anchor AI is not a replacement for professional therapy. In crisis, call 988 (Suicide & Crisis Lifeline).
          </p>
        </div>
      </div>

      {/* Right Sidebar — Extracted Vitals */}
      <div className="w-72 glass-panel border-t-0 border-b-0 border-r-0 p-6 space-y-6 hidden lg:block overflow-y-auto">
        <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider">
          Extracted Vitals
        </h3>

        {latestVitals?.vitals ? (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <MetricGauge label="Stress" value={latestVitals.vitals.stressLevel} color="auto" size={80} />
              <MetricGauge label="Sleep" value={latestVitals.vitals.sleepQuality} color="#38bdf8" size={80} />
              <MetricGauge label="Cravings" value={latestVitals.vitals.cravingIntensity} color="auto" size={80} />
              <MetricGauge label="Mood" value={latestVitals.vitals.moodScore} color="#a78bfa" size={80} />
            </div>

            {latestVitals.suggestedExercise && (
              <GlassCard hoverable={false} className="!p-3 border-sky-500/20">
                <p className="text-[10px] uppercase tracking-wider text-sky-400 font-semibold mb-1">Suggested Exercise</p>
                <p className="text-sm text-white">{latestVitals.suggestedExercise}</p>
              </GlassCard>
            )}
          </div>
        ) : (
          <div className="text-center py-8">
            <Anchor className="w-8 h-8 text-slate-700 mx-auto mb-3" />
            <p className="text-sm text-slate-600">
              Start a conversation and I&apos;ll extract your vitals automatically.
            </p>
          </div>
        )}

        <div className="border-t border-white/5 pt-4">
          <p className="text-[10px] text-slate-600 leading-relaxed">
            Vitals are automatically extracted from your conversation using NLP. 
            These are logged to your recovery timeline and shared with your therapist.
          </p>
        </div>
      </div>
    </div>
  );
}

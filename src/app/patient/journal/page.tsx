"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, Sparkles, ChevronRight, Check, Pencil } from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";
import GlowButton from "@/components/ui/GlowButton";

const CBT_PROMPTS = [
  {
    category: "Gratitude",
    emoji: "🙏",
    color: "emerald",
    prompts: [
      "Name 3 things you're grateful for today, no matter how small.",
      "Who is someone in your life that supports your recovery? What makes them special?",
      "Describe a moment today where you felt at peace, even briefly.",
    ],
  },
  {
    category: "Reflection",
    emoji: "🪞",
    color: "sky",
    prompts: [
      "What was the hardest part of today? How did you handle it?",
      "Did you notice any cognitive distortions today? (All-or-nothing thinking, catastrophizing, etc.)",
      "What's one thing you did today that your past self would be proud of?",
    ],
  },
  {
    category: "Coping",
    emoji: "🛡️",
    color: "purple",
    prompts: [
      "What coping skill did you use today? How effective was it (1-10)?",
      "If you faced a trigger today, describe what happened and how you responded.",
      "Write a letter to your future self about why recovery matters.",
    ],
  },
  {
    category: "Self-Compassion",
    emoji: "💛",
    color: "amber",
    prompts: [
      "If a friend was in your shoes today, what would you tell them?",
      "Name one way you showed yourself kindness today.",
      "What's something you forgive yourself for today?",
    ],
  },
];

interface JournalEntry {
  id: string;
  date: string;
  prompt: string;
  category: string;
  content: string;
  moodBefore: number;
  moodAfter: number;
}

// Demo entries
const DEMO_ENTRIES: JournalEntry[] = [
  {
    id: "j1",
    date: "2026-05-12",
    prompt: "What was the hardest part of today? How did you handle it?",
    category: "Reflection",
    content: "The hardest part was when my coworker asked me to go to happy hour. I felt that old pull, that FOMO. But I used the STOP technique — Stop, Take a breath, Observe, Proceed. I told them I had plans and went to the gym instead. It wasn't easy but I feel strong about it now.",
    moodBefore: 4,
    moodAfter: 7,
  },
  {
    id: "j2",
    date: "2026-05-11",
    prompt: "Name 3 things you're grateful for today, no matter how small.",
    category: "Gratitude",
    content: "1. I woke up sober — 41 days now.\n2. My dog was extra cuddly this morning and it made me smile.\n3. My sponsor texted me without me reaching out first. It's nice to know someone is thinking of me.",
    moodBefore: 5,
    moodAfter: 8,
  },
  {
    id: "j3",
    date: "2026-05-10",
    prompt: "What coping skill did you use today? How effective was it (1-10)?",
    category: "Coping",
    content: "I used 4-7-8 breathing when I felt anxious before my therapy session. Effectiveness: 7/10. It didn't eliminate the anxiety but it brought it down enough that I could walk in the door and actually talk about what's been bothering me.",
    moodBefore: 3,
    moodAfter: 6,
  },
];

export default function JournalPage() {
  const [entries, setEntries] = useState<JournalEntry[]>(DEMO_ENTRIES);
  const [isWriting, setIsWriting] = useState(false);
  const [selectedPrompt, setSelectedPrompt] = useState<{ category: string; prompt: string } | null>(null);
  const [journalText, setJournalText] = useState("");
  const [moodBefore, setMoodBefore] = useState(5);
  const [moodAfter, setMoodAfter] = useState(5);
  const [showPrompts, setShowPrompts] = useState(false);

  const handleSave = () => {
    if (!journalText.trim() || !selectedPrompt) return;

    const newEntry: JournalEntry = {
      id: `j-${Date.now()}`,
      date: new Date().toISOString().split("T")[0],
      prompt: selectedPrompt.prompt,
      category: selectedPrompt.category,
      content: journalText.trim(),
      moodBefore,
      moodAfter,
    };

    setEntries([newEntry, ...entries]);
    setIsWriting(false);
    setJournalText("");
    setSelectedPrompt(null);
    setMoodBefore(5);
    setMoodAfter(5);
  };

  const colorMap: Record<string, { border: string; text: string; bg: string }> = {
    emerald: { border: "border-emerald-500/30", text: "text-emerald-400", bg: "bg-emerald-500/10" },
    sky: { border: "border-sky-500/30", text: "text-sky-400", bg: "bg-sky-500/10" },
    purple: { border: "border-purple-500/30", text: "text-purple-400", bg: "bg-purple-500/10" },
    amber: { border: "border-amber-500/30", text: "text-amber-400", bg: "bg-amber-500/10" },
  };

  return (
    <div className="p-8 space-y-8 max-w-3xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <BookOpen className="text-sky-400" /> Recovery Journal
          </h1>
          <p className="text-slate-400 mt-1">Reflect, process, and grow — one entry at a time</p>
        </div>
        <GlowButton onClick={() => { setIsWriting(true); setShowPrompts(true); }}>
          <Pencil className="w-4 h-4" /> New Entry
        </GlowButton>
      </div>

      {/* Writing Mode */}
      <AnimatePresence>
        {isWriting && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="space-y-5"
          >
            {/* Prompt Selection */}
            {showPrompts && !selectedPrompt && (
              <div className="space-y-4">
                <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-sky-400" /> Choose a CBT Prompt
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {CBT_PROMPTS.map((cat) => {
                    const c = colorMap[cat.color];
                    const randomPrompt = cat.prompts[Math.floor(Math.random() * cat.prompts.length)];
                    return (
                      <GlassCard
                        key={cat.category}
                        onClick={() => setSelectedPrompt({ category: cat.category, prompt: randomPrompt })}
                        className={`${c.border}`}
                      >
                        <div className="flex items-start gap-3">
                          <span className="text-xl">{cat.emoji}</span>
                          <div>
                            <p className={`text-sm font-semibold ${c.text}`}>{cat.category}</p>
                            <p className="text-xs text-slate-500 mt-1 leading-relaxed">{randomPrompt}</p>
                          </div>
                        </div>
                      </GlassCard>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Writing Area */}
            {selectedPrompt && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                <GlassCard hoverable={false} className="!border-l-4 !border-l-sky-500 !p-4">
                  <p className="text-xs text-sky-400 font-semibold uppercase tracking-wider mb-1">{selectedPrompt.category} Prompt</p>
                  <p className="text-sm text-white">{selectedPrompt.prompt}</p>
                </GlassCard>

                {/* Mood Before */}
                <div className="flex items-center gap-4">
                  <span className="text-xs text-slate-500 w-24">Mood Before:</span>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                      <button
                        key={n}
                        onClick={() => setMoodBefore(n)}
                        className={`w-7 h-7 rounded-lg text-xs font-medium transition-all
                          ${n <= moodBefore
                            ? n <= 3 ? "bg-red-500/30 text-red-400" : n <= 6 ? "bg-amber-500/30 text-amber-400" : "bg-emerald-500/30 text-emerald-400"
                            : "bg-slate-800 text-slate-600"
                          }`}
                      >
                        {n}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Textarea */}
                <textarea
                  value={journalText}
                  onChange={(e) => setJournalText(e.target.value)}
                  placeholder="Write your thoughts here... This is a safe space."
                  className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-sky-500/50 text-sm resize-none h-40 leading-relaxed"
                  autoFocus
                />

                {/* Mood After */}
                <div className="flex items-center gap-4">
                  <span className="text-xs text-slate-500 w-24">Mood After:</span>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                      <button
                        key={n}
                        onClick={() => setMoodAfter(n)}
                        className={`w-7 h-7 rounded-lg text-xs font-medium transition-all
                          ${n <= moodAfter
                            ? n <= 3 ? "bg-red-500/30 text-red-400" : n <= 6 ? "bg-amber-500/30 text-amber-400" : "bg-emerald-500/30 text-emerald-400"
                            : "bg-slate-800 text-slate-600"
                          }`}
                      >
                        {n}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-3">
                  <GlowButton onClick={handleSave} disabled={!journalText.trim()}>
                    <Check className="w-4 h-4" /> Save Entry
                  </GlowButton>
                  <button
                    onClick={() => { setIsWriting(false); setSelectedPrompt(null); setJournalText(""); }}
                    className="text-sm text-slate-500 hover:text-white transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Journal Entries */}
      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider">Past Entries</h3>
        {entries.map((entry, i) => (
          <motion.div
            key={entry.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <GlassCard hoverable={false}>
              <div className="flex items-start justify-between mb-3">
                <div>
                  <span className="text-xs text-sky-400 font-semibold uppercase tracking-wider">{entry.category}</span>
                  <p className="text-[11px] text-slate-600 mt-0.5">
                    {new Date(entry.date).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
                  </p>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <span className={`${entry.moodBefore <= 4 ? "text-red-400" : "text-amber-400"}`}>
                    {entry.moodBefore}
                  </span>
                  <ChevronRight className="w-3 h-3 text-slate-600" />
                  <span className={`${entry.moodAfter >= 6 ? "text-emerald-400" : "text-amber-400"} font-bold`}>
                    {entry.moodAfter}
                  </span>
                  <span className="text-slate-600 text-[10px]">mood</span>
                </div>
              </div>

              <p className="text-xs text-slate-500 italic mb-2">&ldquo;{entry.prompt}&rdquo;</p>
              <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-wrap">{entry.content}</p>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

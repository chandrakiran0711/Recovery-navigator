"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Phone,
  MessageSquare,
  Heart,
  Shield,
  UserCircle,
  Plus,
  ExternalLink,
  Headphones,
  Stethoscope,
  Users,
} from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";
import GlowButton from "@/components/ui/GlowButton";

interface Contact {
  id: string;
  name: string;
  role: string;
  phone: string;
  icon: typeof UserCircle;
  color: string;
  available: string;
}

const MY_NETWORK: Contact[] = [
  {
    id: "c1",
    name: "Dr. Rivera",
    role: "Primary Therapist",
    phone: "(937) 555-0142",
    icon: Stethoscope,
    color: "sky",
    available: "Mon–Fri, 9am–5pm",
  },
  {
    id: "c2",
    name: "Mike D.",
    role: "AA Sponsor",
    phone: "(937) 555-0198",
    icon: Shield,
    color: "emerald",
    available: "Anytime — call or text",
  },
  {
    id: "c3",
    name: "Sarah Martinez",
    role: "Sister (Emergency Contact)",
    phone: "(937) 555-0267",
    icon: Heart,
    color: "pink",
    available: "Anytime",
  },
  {
    id: "c4",
    name: "IOP Group Line",
    role: "Armada Recovery Center",
    phone: "(937) 555-0100",
    icon: Users,
    color: "indigo",
    available: "Mon–Fri, 8am–8pm",
  },
];

const CRISIS_LINES = [
  {
    name: "988 Suicide & Crisis Lifeline",
    number: "988",
    desc: "24/7 free and confidential support",
    color: "from-red-500 to-orange-500",
  },
  {
    name: "SAMHSA Helpline",
    number: "1-800-662-4357",
    desc: "Substance abuse referrals & support",
    color: "from-amber-500 to-yellow-500",
  },
  {
    name: "Crisis Text Line",
    number: "Text HOME to 741741",
    desc: "Free 24/7 text-based support",
    color: "from-purple-500 to-indigo-500",
  },
];

export default function NetworkPage() {
  const [showAddForm, setShowAddForm] = useState(false);

  return (
    <div className="p-8 space-y-8 max-w-3xl mx-auto">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white flex items-center gap-3">
          <Phone className="text-sky-400" /> My Support Network
        </h1>
        <p className="text-slate-400 mt-1">
          Your people. One tap away when you need them most.
        </p>
      </div>

      {/* Crisis Lines — Always First */}
      <div>
        <h2 className="text-xs font-semibold text-red-400 uppercase tracking-wider mb-3 flex items-center gap-2">
          <Shield className="w-4 h-4" /> Crisis Resources (24/7)
        </h2>
        <div className="space-y-3">
          {CRISIS_LINES.map((line, i) => (
            <motion.div
              key={line.name}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <a href={`tel:${line.number.replace(/\D/g, "")}`} className="block">
                <div className={`
                  rounded-xl p-4 flex items-center gap-4 cursor-pointer
                  bg-gradient-to-r ${line.color} bg-opacity-10
                  border border-white/10 hover:border-white/20
                  transition-all hover:shadow-lg
                `}
                  style={{ background: `linear-gradient(135deg, rgba(239,68,68,0.1), rgba(249,115,22,0.05))` }}
                >
                  <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-red-400" />
                  </div>
                  <div className="flex-1">
                    <p className="text-white font-semibold text-sm">{line.name}</p>
                    <p className="text-slate-400 text-xs">{line.desc}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-white font-bold text-lg">{line.number}</p>
                    <p className="text-[10px] text-emerald-400">TAP TO CALL</p>
                  </div>
                </div>
              </a>
            </motion.div>
          ))}
        </div>
      </div>

      {/* My People */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-2">
            <Heart className="w-4 h-4" /> My People
          </h2>
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="text-xs text-sky-400 hover:text-sky-300 transition-colors flex items-center gap-1"
          >
            <Plus className="w-3 h-3" /> Add Contact
          </button>
        </div>

        <div className="space-y-3">
          {MY_NETWORK.map((contact, i) => {
            const Icon = contact.icon;
            const colorStyles: Record<string, { bg: string; text: string; border: string }> = {
              sky: { bg: "bg-sky-500/20", text: "text-sky-400", border: "border-sky-500/20" },
              emerald: { bg: "bg-emerald-500/20", text: "text-emerald-400", border: "border-emerald-500/20" },
              pink: { bg: "bg-pink-500/20", text: "text-pink-400", border: "border-pink-500/20" },
              indigo: { bg: "bg-indigo-500/20", text: "text-indigo-400", border: "border-indigo-500/20" },
            };
            const cs = colorStyles[contact.color] || colorStyles.sky;

            return (
              <motion.div
                key={contact.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.08 }}
              >
                <GlassCard hoverable={false} className={`!p-4 ${cs.border}`}>
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-full ${cs.bg} flex items-center justify-center flex-shrink-0`}>
                      <Icon className={`w-6 h-6 ${cs.text}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white font-semibold">{contact.name}</p>
                      <p className="text-xs text-slate-500">{contact.role}</p>
                      <p className="text-[10px] text-slate-600 mt-0.5">{contact.available}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <a
                        href={`tel:${contact.phone.replace(/\D/g, "")}`}
                        className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center hover:bg-emerald-500/30 transition-colors"
                        title="Call"
                      >
                        <Phone className="w-4 h-4 text-emerald-400" />
                      </a>
                      <a
                        href={`sms:${contact.phone.replace(/\D/g, "")}`}
                        className="w-10 h-10 rounded-xl bg-sky-500/20 border border-sky-500/30 flex items-center justify-center hover:bg-sky-500/30 transition-colors"
                        title="Text"
                      >
                        <MessageSquare className="w-4 h-4 text-sky-400" />
                      </a>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Quick Affirmation */}
      <GlassCard hoverable={false} className="!border-l-4 !border-l-emerald-500 text-center">
        <p className="text-lg text-white font-medium mb-1">
          &ldquo;You are never alone in this.&rdquo;
        </p>
        <p className="text-sm text-slate-400">
          Reaching out is the strongest thing you can do. Your network exists because people believe in you.
        </p>
      </GlassCard>
    </div>
  );
}

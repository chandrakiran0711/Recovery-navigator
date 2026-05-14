"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldHalf,
  UserCircle,
  Stethoscope,
  ArrowRight,
  Lock,
  Mail,
  Eye,
  EyeOff,
  ChevronLeft,
} from "lucide-react";
import { useRouter } from "next/navigation";
import GlowButton from "@/components/ui/GlowButton";

type Role = "patient" | "clinician" | null;

interface DemoUser {
  id: string;
  name: string;
  email: string;
  avatar: string;
  subtitle: string;
}

const DEMO_PATIENTS: DemoUser[] = [
  { id: "patient-1", name: "Alex Martinez", email: "alex.m@armada.care", avatar: "AM", subtitle: "IOP Program • Day 42" },
  { id: "patient-2", name: "Jordan Lee", email: "jordan.l@armada.care", avatar: "JL", subtitle: "PHP Program • Day 37" },
  { id: "patient-3", name: "Sam Rivera", email: "sam.r@armada.care", avatar: "SR", subtitle: "Outpatient • Day 53" },
  { id: "patient-4", name: "Casey Morgan", email: "casey.m@armada.care", avatar: "CM", subtitle: "IOP Program • Day 32" },
];

const DEMO_CLINICIANS: DemoUser[] = [
  { id: "clinician-1", name: "Dr. Rivera", email: "dr.rivera@armada.care", avatar: "DR", subtitle: "IOP Therapist • Lead Clinician" },
  { id: "clinician-2", name: "Dr. Patel", email: "dr.patel@armada.care", avatar: "DP", subtitle: "PHP Director • CBT Specialist" },
];

export default function LoginPage() {
  const router = useRouter();
  const [step, setStep] = useState<"role" | "credentials" | "demo">("role");
  const [selectedRole, setSelectedRole] = useState<Role>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleRoleSelect = (role: Role) => {
    setSelectedRole(role);
    setStep("demo");
  };

  const handleDemoLogin = async (user: DemoUser) => {
    setIsLoading(true);
    // Simulate auth delay
    await new Promise((r) => setTimeout(r, 800));
    if (selectedRole === "patient") {
      router.push("/patient");
    } else {
      router.push("/clinician");
    }
  };

  const handleCredentialLogin = async () => {
    if (!email || !password) return;
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    if (selectedRole === "patient") {
      router.push("/patient");
    } else {
      router.push("/clinician");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Ambient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950" />
      <div className="absolute top-[-30%] left-[-15%] w-[60%] h-[60%] bg-blue-600/10 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-30%] right-[-15%] w-[60%] h-[60%] bg-indigo-500/10 blur-[150px] rounded-full pointer-events-none" />

      {/* Floating particles */}
      {[...Array(5)].map((_, i) => {
        const rand1 = (i * 13) % 10 / 10;
        const rand2 = (i * 17) % 10 / 10;
        const rand3 = (i * 23) % 10 / 10;
        
        return (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-sky-400/30 rounded-full"
            animate={{
              y: [0, -100, 0],
              x: [0, rand1 * 50 - 25, 0],
              opacity: [0, 0.6, 0],
            }}
            transition={{
              duration: 4 + rand2 * 3,
              repeat: Infinity,
              delay: i * 0.8,
            }}
            style={{
              left: `${20 + i * 15}%`,
              top: `${60 + rand3 * 20}%`,
            }}
          />
        );
      })}

      {/* Main Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-md mx-4"
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", delay: 0.2 }}
            className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-sky-500 to-blue-600 mb-4 shadow-[0_0_40px_rgba(56,189,248,0.3)]"
          >
            <ShieldHalf className="w-8 h-8 text-white" />
          </motion.div>
          <h1 className="text-2xl font-bold text-white">
            Armada <span className="text-sky-400">Navigator</span>
          </h1>
          <p className="text-slate-500 text-sm mt-1">Recovery Intelligence Platform</p>
        </div>

        {/* Card Body */}
        <div className="glass-panel rounded-2xl overflow-hidden">
          <AnimatePresence mode="wait">
            {/* ========== STEP 1: Role Selection ========== */}
            {step === "role" && (
              <motion.div
                key="role"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="p-8 space-y-6"
              >
                <div className="text-center">
                  <h2 className="text-lg font-semibold text-white">Welcome Back</h2>
                  <p className="text-sm text-slate-400 mt-1">Select your role to continue</p>
                </div>

                <div className="space-y-3">
                  {/* Patient Role */}
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleRoleSelect("patient")}
                    className="w-full flex items-center gap-4 p-4 rounded-xl border border-white/10 bg-white/5 hover:bg-sky-500/10 hover:border-sky-500/30 transition-all group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-sky-500/20 flex items-center justify-center border border-sky-500/30 group-hover:shadow-[0_0_15px_rgba(56,189,248,0.3)] transition-shadow">
                      <UserCircle className="w-6 h-6 text-sky-400" />
                    </div>
                    <div className="flex-1 text-left">
                      <p className="text-white font-medium">I&apos;m a Patient</p>
                      <p className="text-xs text-slate-500">Access your recovery tools, Anchor AI, and Forge</p>
                    </div>
                    <ArrowRight className="w-5 h-5 text-slate-600 group-hover:text-sky-400 group-hover:translate-x-1 transition-all" />
                  </motion.button>

                  {/* Clinician Role */}
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleRoleSelect("clinician")}
                    className="w-full flex items-center gap-4 p-4 rounded-xl border border-white/10 bg-white/5 hover:bg-indigo-500/10 hover:border-indigo-500/30 transition-all group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-indigo-500/20 flex items-center justify-center border border-indigo-500/30 group-hover:shadow-[0_0_15px_rgba(99,102,241,0.3)] transition-shadow">
                      <Stethoscope className="w-6 h-6 text-indigo-400" />
                    </div>
                    <div className="flex-1 text-left">
                      <p className="text-white font-medium">I&apos;m a Clinician</p>
                      <p className="text-xs text-slate-500">Access the Omni-View Dashboard and patient data</p>
                    </div>
                    <ArrowRight className="w-5 h-5 text-slate-600 group-hover:text-indigo-400 group-hover:translate-x-1 transition-all" />
                  </motion.button>
                </div>

                {/* Divider */}
                <div className="flex items-center gap-3">
                  <div className="flex-1 h-px bg-white/10" />
                  <span className="text-[10px] text-slate-600 uppercase tracking-wider">Armada Recovery • Ohio</span>
                  <div className="flex-1 h-px bg-white/10" />
                </div>
              </motion.div>
            )}

            {/* ========== STEP 2: Demo User Selection ========== */}
            {step === "demo" && (
              <motion.div
                key="demo"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="p-8 space-y-5"
              >
                {/* Back button */}
                <button
                  onClick={() => { setStep("role"); setSelectedRole(null); }}
                  className="flex items-center gap-1 text-sm text-slate-500 hover:text-white transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" /> Back
                </button>

                <div className="text-center">
                  <h2 className="text-lg font-semibold text-white">
                    {selectedRole === "patient" ? "Select Patient Profile" : "Select Clinician Profile"}
                  </h2>
                  <p className="text-sm text-slate-400 mt-1">Choose a demo account to explore</p>
                </div>

                {/* User Cards */}
                <div className="space-y-2">
                  {(selectedRole === "patient" ? DEMO_PATIENTS : DEMO_CLINICIANS).map((user, i) => (
                    <motion.button
                      key={user.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.08 }}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      disabled={isLoading}
                      onClick={() => handleDemoLogin(user)}
                      className={`
                        w-full flex items-center gap-3 p-3 rounded-xl border border-white/10 bg-white/5
                        hover:border-${selectedRole === "patient" ? "sky" : "indigo"}-500/30
                        hover:bg-${selectedRole === "patient" ? "sky" : "indigo"}-500/10
                        transition-all group disabled:opacity-50
                      `}
                    >
                      <div className={`
                        w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white
                        ${selectedRole === "patient"
                          ? "bg-gradient-to-br from-sky-500 to-blue-600"
                          : "bg-gradient-to-br from-indigo-500 to-purple-600"
                        }
                      `}>
                        {user.avatar}
                      </div>
                      <div className="flex-1 text-left">
                        <p className="text-white font-medium text-sm">{user.name}</p>
                        <p className="text-[11px] text-slate-500">{user.subtitle}</p>
                      </div>
                      <ArrowRight className={`w-4 h-4 text-slate-600 group-hover:text-${selectedRole === "patient" ? "sky" : "indigo"}-400 group-hover:translate-x-1 transition-all`} />
                    </motion.button>
                  ))}
                </div>

                {/* Or use credentials */}
                <div className="flex items-center gap-3">
                  <div className="flex-1 h-px bg-white/10" />
                  <span className="text-[10px] text-slate-600 uppercase tracking-wider">or</span>
                  <div className="flex-1 h-px bg-white/10" />
                </div>

                <button
                  onClick={() => setStep("credentials")}
                  className="w-full text-center text-sm text-slate-400 hover:text-white transition-colors py-2"
                >
                  Sign in with email & password →
                </button>
              </motion.div>
            )}

            {/* ========== STEP 3: Email/Password Login ========== */}
            {step === "credentials" && (
              <motion.div
                key="credentials"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="p-8 space-y-5"
              >
                <button
                  onClick={() => setStep("demo")}
                  className="flex items-center gap-1 text-sm text-slate-500 hover:text-white transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" /> Back
                </button>

                <div className="text-center">
                  <h2 className="text-lg font-semibold text-white">Sign In</h2>
                  <p className="text-sm text-slate-400 mt-1">
                    {selectedRole === "patient" ? "Patient Portal" : "Clinician Portal"}
                  </p>
                </div>

                <form onSubmit={(e) => { e.preventDefault(); handleCredentialLogin(); }} className="space-y-4">
                  {/* Email */}
                  <div className="space-y-1.5">
                    <label className="text-xs text-slate-400 font-medium uppercase tracking-wider">Email</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@armada.care"
                        className="w-full bg-slate-800/50 border border-slate-700 rounded-xl pl-10 pr-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-sky-500/50 focus:ring-1 focus:ring-sky-500/20 text-sm transition-colors"
                      />
                    </div>
                  </div>

                  {/* Password */}
                  <div className="space-y-1.5">
                    <label className="text-xs text-slate-400 font-medium uppercase tracking-wider">Password</label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                      <input
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full bg-slate-800/50 border border-slate-700 rounded-xl pl-10 pr-10 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-sky-500/50 focus:ring-1 focus:ring-sky-500/20 text-sm transition-colors"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-colors"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {/* Remember / Forgot */}
                  <div className="flex items-center justify-between">
                    <label className="flex items-center gap-2 text-xs text-slate-500 cursor-pointer">
                      <input type="checkbox" className="rounded border-slate-600 bg-slate-800 text-sky-500 focus:ring-sky-500/20" />
                      Remember me
                    </label>
                    <button type="button" className="text-xs text-sky-400 hover:text-sky-300 transition-colors">
                      Forgot password?
                    </button>
                  </div>

                  <GlowButton
                    type="submit"
                    disabled={isLoading}
                    className={`w-full !rounded-xl ${
                      selectedRole === "clinician"
                        ? "!bg-gradient-to-r !from-indigo-500 !to-purple-600"
                        : ""
                    }`}
                  >
                    {isLoading ? (
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>Sign In <ArrowRight className="w-4 h-4" /></>
                    )}
                  </GlowButton>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer */}
        <p className="text-center text-[10px] text-slate-700 mt-6">
          © 2026 Armada Recovery • HIPAA Compliant • Dayton & Akron, Ohio
        </p>
      </motion.div>
    </div>
  );
}

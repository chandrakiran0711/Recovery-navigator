import { ShieldHalf, ArrowLeft, Home } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950" />
      <div className="absolute top-[-30%] left-[-15%] w-[50%] h-[50%] bg-blue-600/5 blur-[150px] rounded-full" />

      <div className="relative z-10 text-center space-y-6 max-w-md mx-auto px-4">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-slate-800/50 border border-white/10 mb-4">
          <ShieldHalf className="w-10 h-10 text-slate-600" />
        </div>

        <div>
          <h1 className="text-7xl font-bold text-white/10 mb-2">404</h1>
          <h2 className="text-xl font-semibold text-white">Page Not Found</h2>
          <p className="text-slate-500 text-sm mt-2">
            This page doesn&apos;t exist, but your recovery journey does. Let&apos;s get you back on track.
          </p>
        </div>

        <div className="flex items-center justify-center gap-3">
          <Link
            href="/login"
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 text-white text-sm font-medium hover:shadow-[0_0_20px_rgba(56,189,248,0.3)] transition-shadow"
          >
            <Home className="w-4 h-4" /> Go Home
          </Link>
          <Link
            href="/patient"
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-white/10 text-slate-400 text-sm font-medium hover:text-white hover:bg-white/5 transition-all"
          >
            <ArrowLeft className="w-4 h-4" /> Patient Portal
          </Link>
        </div>
      </div>
    </div>
  );
}

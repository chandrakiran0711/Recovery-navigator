"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Anchor,
  Swords,
  BarChart3,
  Wind,
  Home,
  ShieldHalf,
  Calendar,
  BookOpen,
  Phone,
} from "lucide-react";

const navItems = [
  { href: "/patient", label: "Home", icon: Home },
  { href: "/patient/anchor", label: "Anchor AI", icon: Anchor },
  { href: "/patient/forge", label: "Resilience Forge", icon: Swords },
  { href: "/patient/vitals", label: "My Vitals", icon: BarChart3 },
  { href: "/patient/mood", label: "Mood Calendar", icon: Calendar },
  { href: "/patient/journal", label: "Journal", icon: BookOpen },
  { href: "/patient/network", label: "Support Network", icon: Phone },
];

export default function PatientSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 h-screen sticky top-0 glass-panel border-t-0 border-b-0 border-l-0 flex flex-col">
      {/* Logo */}
      <Link href="/login" className="flex items-center gap-3 p-6 border-b border-white/5">
        <ShieldHalf className="text-sky-400 w-7 h-7" />
        <span className="text-lg font-semibold text-white tracking-wide">
          Armada <span className="text-sky-400 font-light">Nav</span>
        </span>
      </Link>

      {/* Role Badge */}
      <div className="px-6 py-3">
        <span className="text-[10px] uppercase tracking-[0.2em] text-slate-500 font-semibold">
          Patient Portal
        </span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive =
            pathname === item.href ||
            (item.href !== "/patient" && pathname.startsWith(item.href));
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`
                flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium
                transition-all duration-200
                ${isActive
                  ? "bg-sky-500/15 text-sky-400 shadow-[0_0_15px_rgba(56,189,248,0.1)]"
                  : "text-slate-400 hover:text-white hover:bg-white/5"
                }
              `}
            >
              <Icon className={`w-5 h-5 ${isActive ? "text-sky-400" : ""}`} />
              {item.label}
              {isActive && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Crisis Button */}
      <div className="p-4 border-t border-white/5">
        <Link
          href="/breathe"
          className="flex items-center justify-center gap-2 w-full py-3 rounded-xl 
            bg-gradient-to-r from-red-500/20 to-orange-500/20 
            border border-red-500/30 text-red-400
            hover:from-red-500/30 hover:to-orange-500/30 hover:text-red-300
            transition-all text-sm font-medium"
        >
          <Wind className="w-4 h-4" />
          Crisis? Breathe Now
        </Link>
      </div>
    </aside>
  );
}

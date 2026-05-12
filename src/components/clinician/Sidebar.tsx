"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  AlertTriangle,
  ShieldHalf,
} from "lucide-react";

const navItems = [
  { href: "/clinician", label: "Dashboard", icon: LayoutDashboard },
  { href: "/clinician/patients", label: "Patients", icon: Users },
  { href: "/clinician/alerts", label: "Alerts", icon: AlertTriangle },
];

export default function ClinicianSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 h-screen sticky top-0 glass-panel border-t-0 border-b-0 border-l-0 flex flex-col">
      {/* Logo */}
      <Link href="/" className="flex items-center gap-3 p-6 border-b border-white/5">
        <ShieldHalf className="text-indigo-400 w-7 h-7" />
        <span className="text-lg font-semibold text-white tracking-wide">
          Armada <span className="text-indigo-400 font-light">Nav</span>
        </span>
      </Link>

      {/* Role Badge */}
      <div className="px-6 py-3">
        <span className="text-[10px] uppercase tracking-[0.2em] text-indigo-400/70 font-semibold">
          Clinician Portal
        </span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 space-y-1">
        {navItems.map((item) => {
          const isActive =
            pathname === item.href ||
            (item.href !== "/clinician" && pathname.startsWith(item.href));
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`
                flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium
                transition-all duration-200
                ${isActive
                  ? "bg-indigo-500/15 text-indigo-400 shadow-[0_0_15px_rgba(99,102,241,0.1)]"
                  : "text-slate-400 hover:text-white hover:bg-white/5"
                }
              `}
            >
              <Icon className={`w-5 h-5 ${isActive ? "text-indigo-400" : ""}`} />
              {item.label}
              {isActive && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Clinician Info */}
      <div className="p-4 border-t border-white/5">
        <div className="flex items-center gap-3 px-3 py-2">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-sm font-bold">
            DR
          </div>
          <div>
            <p className="text-sm text-white font-medium">Dr. Rivera</p>
            <p className="text-[11px] text-slate-500">IOP Therapist</p>
          </div>
        </div>
      </div>
    </aside>
  );
}

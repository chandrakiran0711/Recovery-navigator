"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface MetricGaugeProps {
  label: string;
  value: number;
  max?: number;
  color?: string;
  size?: number;
  icon?: React.ReactNode;
}

export default function MetricGauge({
  label,
  value,
  max = 10,
  color = "#38bdf8",
  size = 100,
  icon,
}: MetricGaugeProps) {
  const [animatedValue, setAnimatedValue] = useState(0);
  const radius = (size - 12) / 2;
  const circumference = 2 * Math.PI * radius;
  const percentage = animatedValue / max;
  const strokeDashoffset = circumference * (1 - percentage);

  useEffect(() => {
    const timer = setTimeout(() => setAnimatedValue(value), 100);
    return () => clearTimeout(timer);
  }, [value]);

  // Color based on severity
  const getColor = () => {
    const ratio = value / max;
    if (ratio <= 0.3) return "#22c55e"; // green
    if (ratio <= 0.6) return "#f59e0b"; // amber
    return "#ef4444"; // red
  };

  const displayColor = color === "auto" ? getColor() : color;

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative" style={{ width: size, height: size }}>
        {/* Background circle */}
        <svg width={size} height={size} className="transform -rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth={6}
          />
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={displayColor}
            strokeWidth={6}
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            style={{ filter: `drop-shadow(0 0 6px ${displayColor}40)` }}
          />
        </svg>

        {/* Center text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          {icon && <div className="mb-0.5 opacity-60">{icon}</div>}
          <span className="text-xl font-bold text-white" style={{ color: displayColor }}>
            {value}
          </span>
          <span className="text-[9px] text-slate-500 uppercase tracking-wider">/ {max}</span>
        </div>
      </div>
      <span className="text-xs text-slate-400 font-medium">{label}</span>
    </div>
  );
}

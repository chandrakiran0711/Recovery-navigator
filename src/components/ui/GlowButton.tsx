"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface GlowButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "danger" | "success" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  disabled?: boolean;
  type?: "button" | "submit";
}

const variants = {
  primary: {
    bg: "bg-gradient-to-r from-sky-500 to-blue-600",
    glow: "hover:shadow-[0_0_25px_rgba(56,189,248,0.5)]",
    text: "text-white",
  },
  danger: {
    bg: "bg-gradient-to-r from-red-500 to-rose-600",
    glow: "hover:shadow-[0_0_25px_rgba(244,63,94,0.5)]",
    text: "text-white",
  },
  success: {
    bg: "bg-gradient-to-r from-emerald-500 to-green-600",
    glow: "hover:shadow-[0_0_25px_rgba(52,211,153,0.5)]",
    text: "text-white",
  },
  ghost: {
    bg: "bg-transparent border border-slate-600",
    glow: "hover:shadow-[0_0_15px_rgba(148,163,184,0.2)]",
    text: "text-slate-300 hover:text-white",
  },
};

const sizes = {
  sm: "px-4 py-2 text-sm rounded-lg",
  md: "px-6 py-3 text-base rounded-xl",
  lg: "px-8 py-4 text-lg rounded-2xl",
};

export default function GlowButton({
  children,
  onClick,
  variant = "primary",
  size = "md",
  className = "",
  disabled = false,
  type = "button",
}: GlowButtonProps) {
  const v = variants[variant];

  return (
    <motion.button
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        ${v.bg} ${v.glow} ${v.text} ${sizes[size]}
        font-semibold transition-all duration-300
        disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none
        flex items-center justify-center gap-2
        ${className}
      `}
    >
      {children}
    </motion.button>
  );
}

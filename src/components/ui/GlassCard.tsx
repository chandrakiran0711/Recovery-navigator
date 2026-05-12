"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  glowColor?: string;
  hoverable?: boolean;
  onClick?: () => void;
}

export default function GlassCard({
  children,
  className = "",
  glowColor = "rgba(56, 189, 248, 0.15)",
  hoverable = true,
  onClick,
}: GlassCardProps) {
  return (
    <motion.div
      whileHover={hoverable ? { y: -4, scale: 1.01 } : undefined}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      onClick={onClick}
      className={`
        glass-panel rounded-2xl p-6 
        transition-shadow duration-300
        ${hoverable ? "cursor-pointer" : ""}
        ${className}
      `}
      style={{
        ...(hoverable
          ? {}
          : {}),
      }}
      onMouseEnter={(e) => {
        if (hoverable) {
          (e.currentTarget as HTMLElement).style.boxShadow = `0 0 30px ${glowColor}`;
          (e.currentTarget as HTMLElement).style.borderColor = glowColor;
        }
      }}
      onMouseLeave={(e) => {
        if (hoverable) {
          (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 30px rgba(0,0,0,0.1)";
          (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.1)";
        }
      }}
    >
      {children}
    </motion.div>
  );
}

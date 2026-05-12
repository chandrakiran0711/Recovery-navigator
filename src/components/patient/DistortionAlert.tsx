"use client";

import { motion, AnimatePresence } from "framer-motion";

interface DistortionAlertProps {
  distortion: string;
  onDismiss?: () => void;
}

export default function DistortionAlert({ distortion, onDismiss }: DistortionAlertProps) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: -10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="relative rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 backdrop-blur-sm"
      >
        {/* Glow effect */}
        <div className="absolute inset-0 rounded-xl bg-amber-400/5 animate-pulse pointer-events-none" />
        
        <div className="relative flex items-start gap-3">
          <div className="w-8 h-8 rounded-full bg-amber-500/20 flex items-center justify-center flex-shrink-0">
            <span className="text-lg">🧠</span>
          </div>
          <div className="flex-1">
            <p className="text-xs font-semibold uppercase tracking-wider text-amber-400 mb-1">
              Cognitive Pattern Detected
            </p>
            <p className="text-sm text-amber-200/90">
              <strong>&ldquo;{distortion}&rdquo;</strong> — This is a common thinking pattern. 
              It doesn&apos;t define your reality. Let&apos;s reframe this together.
            </p>
          </div>
          {onDismiss && (
            <button
              onClick={onDismiss}
              className="text-amber-500/50 hover:text-amber-400 text-sm"
            >
              ✕
            </button>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

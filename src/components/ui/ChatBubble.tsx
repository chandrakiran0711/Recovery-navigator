"use client";

import { motion } from "framer-motion";

interface ChatBubbleProps {
  role: "user" | "assistant";
  content: string;
  timestamp?: string;
  isStreaming?: boolean;
  avatar?: string;
}

export default function ChatBubble({
  role,
  content,
  timestamp,
  isStreaming = false,
  avatar,
}: ChatBubbleProps) {
  const isUser = role === "user";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.3 }}
      className={`flex gap-3 ${isUser ? "flex-row-reverse" : "flex-row"} mb-4`}
    >
      {/* Avatar */}
      <div
        className={`
          w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold
          ${isUser
            ? "bg-gradient-to-br from-sky-500 to-blue-600 text-white"
            : "bg-gradient-to-br from-indigo-500 to-purple-600 text-white"
          }
        `}
      >
        {avatar || (isUser ? "Y" : "A")}
      </div>

      {/* Bubble */}
      <div
        className={`
          max-w-[75%] rounded-2xl px-4 py-3 text-sm leading-relaxed
          ${isUser
            ? "bg-sky-600/30 text-sky-50 rounded-tr-sm border border-sky-500/20"
            : "bg-slate-700/50 text-slate-100 rounded-tl-sm border border-slate-600/30"
          }
        `}
      >
        <p className="whitespace-pre-wrap">{content}</p>
        {isStreaming && (
          <span className="inline-flex gap-1 mt-1">
            <span className="w-1.5 h-1.5 bg-sky-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
            <span className="w-1.5 h-1.5 bg-sky-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
            <span className="w-1.5 h-1.5 bg-sky-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
          </span>
        )}
        {timestamp && (
          <p className={`text-[10px] mt-1.5 ${isUser ? "text-sky-300/50" : "text-slate-500"}`}>
            {timestamp}
          </p>
        )}
      </div>
    </motion.div>
  );
}

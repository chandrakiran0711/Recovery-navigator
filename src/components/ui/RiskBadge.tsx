interface RiskBadgeProps {
  level: "LOW" | "MEDIUM" | "HIGH";
  score?: number;
  size?: "sm" | "md";
}

const config = {
  LOW: {
    bg: "bg-emerald-500/20",
    border: "border-emerald-500/40",
    text: "text-emerald-400",
    dot: "bg-emerald-400",
    label: "Low Risk",
  },
  MEDIUM: {
    bg: "bg-amber-500/20",
    border: "border-amber-500/40",
    text: "text-amber-400",
    dot: "bg-amber-400",
    label: "Medium Risk",
  },
  HIGH: {
    bg: "bg-red-500/20",
    border: "border-red-500/40",
    text: "text-red-400",
    dot: "bg-red-400",
    label: "High Risk",
  },
};

export default function RiskBadge({ level, score, size = "md" }: RiskBadgeProps) {
  const c = config[level];
  const isSmall = size === "sm";

  return (
    <span
      className={`
        inline-flex items-center gap-1.5 border rounded-full
        ${c.bg} ${c.border} ${c.text}
        ${isSmall ? "px-2 py-0.5 text-xs" : "px-3 py-1 text-sm"}
        font-medium
      `}
    >
      <span className={`${c.dot} rounded-full animate-pulse ${isSmall ? "w-1.5 h-1.5" : "w-2 h-2"}`} />
      {c.label}
      {score !== undefined && (
        <span className="opacity-70 ml-0.5">({score})</span>
      )}
    </span>
  );
}

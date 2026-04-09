import React from "react";
import { motion } from "motion/react";
import { 
  Droplets, 
  Sprout, 
  Wind, 
  RotateCcw, 
  Eye, 
  Scissors, 
  Sparkles,
  TreeDeciduous,
  Blend
} from "lucide-react";
import type { TendLogEntry, CareActionType } from "./plantData";

const actionIcons: Record<CareActionType, React.ElementType> = {
  Water: Droplets,
  Fertilize: Sprout,
  Mist: Wind,
  Rotate: RotateCcw,
  Observe: Eye,
  Trim: Scissors,
  Dust: Sparkles,
  Repot: TreeDeciduous,
  Prune: Blend,
};

const actionColors: Record<CareActionType, string> = {
  Water: "#4F0C28",
  Fertilize: "#BAD797",
  Mist: "#A3B4D4",
  Rotate: "#5C3A2E",
  Observe: "#2A0818",
  Trim: "#B91C3A",
  Dust: "#F2EEE8",
  Repot: "#4F0C28",
  Prune: "#5C3A2E",
};

interface CareTimelineProps {
  entries: TendLogEntry[];
  maxDisplay?: number;
}

export function CareTimeline({ entries, maxDisplay = 10 }: CareTimelineProps) {
  const displayEntries = entries.slice(0, maxDisplay);

  if (displayEntries.length === 0) {
    return (
      <div 
        className="p-6 rounded-2xl text-center"
        style={{ backgroundColor: "rgba(42,8,24,0.04)" }}
      >
        <p style={{ 
          fontFamily: "var(--unfurl-font-mono)",
          fontSize: "10px",
          fontWeight: 500,
          letterSpacing: "1.5px",
          textTransform: "uppercase",
          color: "rgba(42,8,24,0.6)"
        }}>
          No care history yet
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-0">
      {displayEntries.map((entry, idx) => {
        const Icon = actionIcons[entry.action];
        const color = actionColors[entry.action];
        const isLast = idx === displayEntries.length - 1;

        return (
          <motion.div
            key={entry.id}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.05, duration: 0.3 }}
            className="relative flex gap-3 pb-4"
          >
            {/* Timeline line */}
            {!isLast && (
              <div
                className="absolute left-[17px] top-[36px] w-[1px] bottom-0"
                style={{ backgroundColor: "rgba(42,8,24,0.1)" }}
              />
            )}

            {/* Icon circle */}
            <div
              className="flex-shrink-0 w-[36px] h-[36px] rounded-full flex items-center justify-center"
              style={{ 
                backgroundColor: `${color}15`,
                border: `1.5px solid ${color}30`
              }}
            >
              <Icon 
                className="w-4 h-4" 
                style={{ color }}
                strokeWidth={1.5}
              />
            </div>

            {/* Content */}
            <div className="flex-1 pt-1 min-w-0">
              <div className="flex items-center justify-between gap-2 mb-1">
                <p
                  style={{
                    fontFamily: "var(--unfurl-font-sans)",
                    fontSize: "15px",
                    fontWeight: 600,
                    color: "#2A0818",
                  }}
                >
                  {entry.action}
                </p>
                <p
                  style={{
                    fontFamily: "var(--unfurl-font-mono)",
                    fontSize: "10px",
                    fontWeight: 500,
                    letterSpacing: "1px",
                    textTransform: "uppercase",
                    color: "rgba(42,8,24,0.55)",
                    whiteSpace: "nowrap",
                  }}
                >
                  {entry.date}
                </p>
              </div>

              {entry.note && (
                <p
                  style={{
                    fontFamily: "var(--unfurl-font-sans)",
                    fontSize: "14px",
                    lineHeight: "1.5",
                    color: "rgba(42,8,24,0.7)",
                  }}
                >
                  {entry.note}
                </p>
              )}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

import { motion } from "motion/react";
import React from "react";

export type AmbientType = "fact" | "moment" | "milestone";

interface AmbientCardProps {
  type: AmbientType;
  content: string;
  tintColor?: string;
}

/**
 * AmbientCard - Soft card for daily facts, moments, or milestones
 * 
 * Design:
 * - Tinted background
 * - Italic text
 * - Soft, ambient presence
 * 
 * Usage:
 * ```tsx
 * <AmbientCard
 *   type="fact"
 *   content="Ferns have existed for over 360 million years — older than flowering plants."
 * />
 * ```
 */
export function AmbientCard({ type, content, tintColor }: AmbientCardProps) {
  const defaultTints: Record<AmbientType, string> = {
    fact: "rgba(186,215,151,0.12)",
    moment: "rgba(79,12,40,0.08)",
    milestone: "rgba(233,110,68,0.10)",
  };

  const labels: Record<AmbientType, string> = {
    fact: "Plant Wisdom",
    moment: "Unfurl Moment",
    milestone: "Milestone",
  };

  return (
    <motion.div
      className="p-5 rounded-2xl"
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      style={{
        backgroundColor: tintColor || defaultTints[type],
      }}
    >
      <div
        className="mb-2"
        style={{
          fontFamily: "var(--unfurl-font-mono)",
          fontSize: "8px",
          fontWeight: 500,
          letterSpacing: "1.5px",
          textTransform: "uppercase",
          color: "rgba(42,8,24,0.45)",
        }}
      >
        {labels[type]}
      </div>
      <p
        style={{
          fontFamily: "var(--unfurl-font-body)",
          fontSize: "15px",
          fontWeight: 400,
          fontStyle: "italic",
          lineHeight: 1.6,
          color: "rgba(42,8,24,0.70)",
        }}
      >
        {content}
      </p>
    </motion.div>
  );
}
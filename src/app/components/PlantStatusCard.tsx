import React from "react";
import { motion } from "motion/react";
import { type Mood, moodConfig } from "./plantData";

interface PlantStatusCardProps {
  id: string;
  nickname: string;
  mood: Mood;
  avatarUrl?: string;
  tended: boolean;
  onClick?: () => void;
}

/**
 * PlantStatusCard - Compact horizontal status card for home screen
 * 
 * Design:
 * - 80px wide
 * - 64px circular avatar with mood ring border
 * - Nickname in small caps below
 * - Small mood pill
 * - Dimmed if already tended
 * 
 * Usage:
 * ```tsx
 * <PlantStatusCard
 *   id="1"
 *   nickname="Fern"
 *   mood="settled"
 *   tended={false}
 * />
 * ```
 */
export function PlantStatusCard({
  id,
  nickname,
  mood,
  avatarUrl,
  tended,
  onClick,
}: PlantStatusCardProps) {
  const config = moodConfig[mood];

  return (
    <motion.button
      onClick={onClick}
      className="shrink-0"
      whileTap={{ scale: 0.93 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
      style={{
        width: "80px",
        opacity: tended ? 0.4 : 1,
        transition: "opacity 0.3s ease",
      }}
    >
      {/* Circular avatar with mood ring */}
      <div className="relative w-16 h-16 mx-auto mb-2">
        {/* Mood ring border */}
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{
            border: `3px solid ${config.bgFull}`,
            opacity: tended ? 0.3 : 0.55,
          }}
          animate={
            !tended
              ? { scale: [1, 1.06, 1], opacity: [0.55, 0.35, 0.55] }
              : {}
          }
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        {/* Avatar */}
        <div
          className="absolute inset-1 rounded-full overflow-hidden"
          style={{
            backgroundColor: "rgba(186,215,151,0.15)",
          }}
        >
          {avatarUrl ? (
            <img src={avatarUrl} alt={nickname} className="w-full h-full object-cover" />
          ) : (
            <div
              className="w-full h-full flex items-center justify-center"
              style={{
                fontFamily: "var(--unfurl-font-display)",
                fontSize: "20px",
                fontWeight: 600,
                color: "rgba(42,8,24,0.35)",
              }}
            >
              {nickname.charAt(0).toUpperCase()}
            </div>
          )}
        </div>
      </div>

      {/* Nickname */}
      <div
        className="mb-1.5 px-1"
        style={{
          fontFamily: "var(--unfurl-font-mono)",
          fontSize: "9px",
          fontWeight: 500,
          letterSpacing: "1.5px",
          textTransform: "uppercase",
          color: "rgba(42,8,24,0.65)",
          lineHeight: 1.2,
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
        }}
      >
        {nickname}
      </div>

      {/* Mood pill — fixed: separate bg opacity from text opacity */}
      <div
        className="mx-auto px-2 py-0.5 rounded-full"
        style={{
          backgroundColor: `${config.bgFull}20`,
          width: "fit-content",
        }}
      >
        <span
          style={{
            fontFamily: "var(--unfurl-font-mono)",
            fontSize: "10px",
            fontWeight: 500,
            letterSpacing: "1px",
            textTransform: "uppercase",
            color: config.color,
            opacity: 0.7,
          }}
        >
          {mood}
        </span>
      </div>
    </motion.button>
  );
}
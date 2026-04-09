import React from "react";
import { type Mood, moodConfig } from "./plantData";

interface MoodHistoryBarProps {
  /** Array of 7 mood values representing the past week (oldest to newest) */
  moodHistory: Mood[];
  /** Optional class name for additional styling */
  className?: string;
}

/**
 * MoodHistoryBar - A visual 7-day mood history strip
 * 
 * Displays a horizontal bar with 7 equal segments, each colored by mood:
 * - Glowing: Deep plum (#4F0C28)
 * - Settled: Matcha green (#BAD797) 
 * - Parched: Warm brown (#5C3A2E)
 * - Wilting: Red (#B91C3A)
 * - Dormant: Slate blue (#A3B4D4)
 * 
 * Usage:
 * ```tsx
 * <MoodHistoryBar moodHistory={["settled", "settled", "glowing", "glowing", "glowing", "glowing", "glowing"]} />
 * ```
 */
export function MoodHistoryBar({ moodHistory, className = "" }: MoodHistoryBarProps) {
  // Ensure we always have 7 segments
  const history = moodHistory.length >= 7 
    ? moodHistory.slice(-7) 
    : [...Array(7 - moodHistory.length).fill("settled"), ...moodHistory];

  return (
    <div
      className={`flex ${className}`}
      style={{
        height: "8px",
        borderRadius: "999px",
        overflow: "hidden",
      }}
    >
      {history.map((mood, i) => (
        <div
          key={i}
          className="flex-1"
          style={{
            backgroundColor: moodConfig[mood].bgFull,
          }}
        />
      ))}
    </div>
  );
}

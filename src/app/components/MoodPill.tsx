import React from "react";
import { type Mood, moodConfig } from "./plantData";

export function MoodPill({ mood }: { mood: Mood }) {
  const config = moodConfig[mood];
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1"
      style={{ backgroundColor: config.bg }}
    >
      <span
        className="rounded-full shrink-0"
        style={{
          width: "6px",
          height: "6px",
          backgroundColor: config.color,
        }}
      />
      <span
        style={{
          fontFamily: "var(--unfurl-font-mono)",
          fontSize: "10px",
          fontWeight: 500,
          letterSpacing: "2px",
          textTransform: "uppercase" as const,
          color: config.color,
        }}
      >
        {config.label}
      </span>
    </span>
  );
}
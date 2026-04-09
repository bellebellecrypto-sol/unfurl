import React from "react";
import { MoodHistoryBar } from "./MoodHistoryBar";
import { BottomTabs } from "./BottomTabs";
import { type Mood } from "./plantData";

export function MoodHistoryDemo() {
  const examples: { label: string; description: string; moods: Mood[] }[] = [
    {
      label: "Thriving Plant",
      description: "Consistently glowing all week",
      moods: ["glowing", "glowing", "glowing", "glowing", "glowing", "glowing", "glowing"],
    },
    {
      label: "Struggling Plant",
      description: "Declined from settled to wilting",
      moods: ["settled", "parched", "parched", "wilting", "wilting", "wilting", "wilting"],
    },
    {
      label: "Stable Plant",
      description: "Steady and settled",
      moods: ["settled", "settled", "settled", "settled", "settled", "settled", "settled"],
    },
    {
      label: "Recovery Journey",
      description: "Improved from wilting to glowing",
      moods: ["wilting", "wilting", "parched", "parched", "settled", "settled", "glowing"],
    },
    {
      label: "Dormant Period",
      description: "Resting through winter",
      moods: ["settled", "dormant", "dormant", "dormant", "dormant", "dormant", "dormant"],
    },
    {
      label: "Mixed Week",
      description: "Varied moods throughout",
      moods: ["glowing", "settled", "parched", "settled", "glowing", "settled", "settled"],
    },
  ];

  return (
    <div
      className="min-h-screen max-w-md mx-auto pb-24 px-4"
      style={{
        backgroundColor: "var(--unfurl-surface)",
        paddingTop: "env(safe-area-inset-top, 54px)",
      }}
    >
      {/* Header */}
      <div className="pt-6 pb-8">
        <div
          style={{
            fontFamily: "var(--unfurl-font-mono)",
            fontSize: "10px",
            fontWeight: 500,
            letterSpacing: "2px",
            textTransform: "uppercase",
            color: "rgba(42,8,24,0.45)",
          }}
        >
          Component Demo
        </div>
        <h1
          className="mt-2"
          style={{
            fontFamily: "var(--unfurl-font-display)",
            fontSize: "32px",
            fontWeight: 600,
            lineHeight: 1.05,
            color: "var(--unfurl-dark)",
          }}
        >
          7-Day Mood History
        </h1>
        <p
          className="mt-2"
          style={{
            fontFamily: "var(--unfurl-font-body)",
            fontSize: "14px",
            fontWeight: 400,
            lineHeight: 1.5,
            color: "rgba(42,8,24,0.55)",
          }}
        >
          An 8px horizontal strip showing plant health over the past week at a glance.
        </p>
      </div>

      {/* Legend */}
      <div
        className="p-4 rounded-2xl mb-6"
        style={{ backgroundColor: "rgba(42,8,24,0.04)" }}
      >
        <div
          className="mb-3"
          style={{
            fontFamily: "var(--unfurl-font-mono)",
            fontSize: "10px",
            fontWeight: 500,
            letterSpacing: "2px",
            textTransform: "uppercase",
            color: "rgba(42,8,24,0.6)",
          }}
        >
          Mood Colors
        </div>
        <div className="space-y-2">
          {[
            { color: "#4F0C28", label: "Glowing", desc: "Deep plum" },
            { color: "#BAD797", label: "Settled", desc: "Matcha green" },
            { color: "#5C3A2E", label: "Parched", desc: "Warm brown" },
            { color: "#B91C3A", label: "Wilting", desc: "Red" },
            { color: "#A3B4D4", label: "Dormant", desc: "Slate blue" },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-3">
              <div
                className="w-6 h-6 rounded-full shrink-0"
                style={{ backgroundColor: item.color }}
              />
              <div className="flex-1">
                <div
                  style={{
                    fontFamily: "var(--unfurl-font-body)",
                    fontSize: "14px",
                    fontWeight: 600,
                    color: "var(--unfurl-dark)",
                  }}
                >
                  {item.label}
                </div>
                <div
                  style={{
                    fontFamily: "var(--unfurl-font-body)",
                    fontSize: "11px",
                    fontWeight: 400,
                    color: "rgba(42,8,24,0.45)",
                  }}
                >
                  {item.desc}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Examples */}
      <div className="space-y-6">
        {examples.map((example, i) => (
          <div key={i}>
            <div className="mb-2">
              <div
                style={{
                  fontFamily: "var(--unfurl-font-display)",
                  fontSize: "16px",
                  fontWeight: 600,
                  color: "var(--unfurl-dark)",
                }}
              >
                {example.label}
              </div>
              <div
                className="mt-0.5"
                style={{
                  fontFamily: "var(--unfurl-font-body)",
                  fontSize: "12px",
                  fontWeight: 400,
                  color: "rgba(42,8,24,0.45)",
                }}
              >
                {example.description}
              </div>
            </div>
            <MoodHistoryBar moodHistory={example.moods} />
          </div>
        ))}
      </div>

      <BottomTabs />
    </div>
  );
}
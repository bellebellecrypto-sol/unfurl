import React, { useState } from "react";
import { ProgressiveUnlockList, type UnlockTier } from "./ProgressiveUnlockList";
import { BottomTabs } from "./BottomTabs";
import { Minus, Plus } from "lucide-react";

export function ProgressiveUnlockListDemo() {
  const [currentDays, setCurrentDays] = useState(15);

  const sampleTiers: UnlockTier[] = [
    {
      id: "1",
      name: "Seedling",
      icon: "sprout",
      dayMilestone: 1,
      description:
        "Welcome to Unfurl! Start your plant care journey by adding your first plant and learning the basics of daily tending.",
      unlocked: true,
    },
    {
      id: "2",
      name: "Voice",
      icon: "message",
      dayMilestone: 7,
      description:
        "You've been tending for a week! Unlock the ability to add journal entries with each check-in and track your plant's story over time.",
      unlocked: true,
    },
    {
      id: "3",
      name: "Origins",
      icon: "compass",
      dayMilestone: 30,
      description:
        "A month of dedication unlocks the Origins feature. Document where each plant came from, who gave it to you, and the memories attached to it.",
      unlocked: false,
    },
    {
      id: "4",
      name: "Deep Knowledge",
      icon: "book",
      dayMilestone: 60,
      description:
        "After 60 days, access advanced care insights including seasonal guides, propagation tips, and detailed health diagnostics for each plant.",
      unlocked: false,
    },
    {
      id: "5",
      name: "Mastery",
      icon: "award",
      dayMilestone: 100,
      description:
        "Reach 100 days to unlock Mastery tier. Access the full greenhouse library, expert tips, community features, and exclusive plant profiles.",
      unlocked: false,
    },
  ];

  const adjustDays = (delta: number) => {
    setCurrentDays(Math.max(0, Math.min(120, currentDays + delta)));
  };

  return (
    <div
      className="min-h-screen max-w-md mx-auto pb-24"
      style={{
        backgroundColor: "var(--unfurl-surface)",
        paddingTop: "env(safe-area-inset-top, 54px)",
      }}
    >
      {/* Header */}
      <div className="px-5 pt-6 pb-8">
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
          Progressive Unlock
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
          A progressive disclosure list for tier unlocks. Shows unlocked features, next unlock with
          progress, and teased locked features.
        </p>
      </div>

      {/* Design Specs */}
      <div className="px-5 mb-6">
        <div
          className="p-4 rounded-2xl"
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
              color: "rgba(42,8,24,0.45)",
            }}
          >
            Design Specs
          </div>
          <ul className="space-y-2">
            {[
              "Unlocked: Full description + checkmark",
              "Next unlock: Progress bar + days remaining",
              "First locked: Blurred teaser + lock badge",
              "Other locked: Hidden from view",
              "Plum accents for active/unlocked states",
            ].map((item, i) => (
              <li
                key={i}
                style={{
                  fontFamily: "var(--unfurl-font-body)",
                  fontSize: "13px",
                  fontWeight: 400,
                  color: "rgba(42,8,24,0.65)",
                  paddingLeft: "12px",
                  position: "relative",
                }}
              >
                <span
                  style={{
                    position: "absolute",
                    left: 0,
                    color: "rgba(42,8,24,0.25)",
                  }}
                >
                  •
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Interactive day counter */}
      <div className="px-5 mb-6">
        <div
          className="p-5 rounded-2xl"
          style={{
            backgroundColor: "#FFFFFF",
            border: "1px solid rgba(0,0,0,0.06)",
          }}
        >
          <div
            className="mb-4 text-center"
            style={{
              fontFamily: "var(--unfurl-font-mono)",
              fontSize: "10px",
              fontWeight: 500,
              letterSpacing: "2px",
              textTransform: "uppercase",
              color: "rgba(42,8,24,0.45)",
            }}
          >
            Interactive Demo
          </div>
          <div className="flex items-center justify-center gap-4 mb-3">
            <button
              onClick={() => adjustDays(-1)}
              className="w-10 h-10 rounded-full flex items-center justify-center transition-all active:scale-95"
              style={{
                backgroundColor: "rgba(42,8,24,0.08)",
              }}
            >
              <Minus className="w-4 h-4" style={{ color: "#4F0C28" }} />
            </button>
            <div className="text-center">
              <div
                style={{
                  fontFamily: "var(--unfurl-font-display)",
                  fontSize: "40px",
                  fontWeight: 600,
                  color: "#4F0C28",
                  lineHeight: 1,
                }}
              >
                {currentDays}
              </div>
              <div
                className="mt-1"
                style={{
                  fontFamily: "var(--unfurl-font-mono)",
                  fontSize: "9px",
                  fontWeight: 500,
                  letterSpacing: "1.5px",
                  textTransform: "uppercase",
                  color: "rgba(42,8,24,0.45)",
                }}
              >
                Days Active
              </div>
            </div>
            <button
              onClick={() => adjustDays(1)}
              className="w-10 h-10 rounded-full flex items-center justify-center transition-all active:scale-95"
              style={{
                backgroundColor: "rgba(42,8,24,0.08)",
              }}
            >
              <Plus className="w-4 h-4" style={{ color: "#4F0C28" }} />
            </button>
          </div>
          <div className="flex gap-2">
            {[1, 7, 30, 60, 100].map((days) => (
              <button
                key={days}
                onClick={() => setCurrentDays(days)}
                className="flex-1 py-2 px-2 rounded-lg transition-all active:scale-95"
                style={{
                  backgroundColor:
                    currentDays === days ? "rgba(79,12,40,0.12)" : "rgba(42,8,24,0.04)",
                  fontFamily: "var(--unfurl-font-mono)",
                  fontSize: "10px",
                  fontWeight: 500,
                  color: currentDays === days ? "#4F0C28" : "rgba(42,8,24,0.45)",
                }}
              >
                {days}d
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Progressive unlock list */}
      <div className="px-5 mb-8">
        <div
          className="mb-4"
          style={{
            fontFamily: "var(--unfurl-font-mono)",
            fontSize: "10px",
            fontWeight: 500,
            letterSpacing: "2px",
            textTransform: "uppercase",
            color: "rgba(42,8,24,0.45)",
          }}
        >
          Feature Unlocks
        </div>
        <ProgressiveUnlockList tiers={sampleTiers} currentDays={currentDays} />
      </div>

      {/* Usage notes */}
      <div className="px-5 mb-8">
        <div
          className="p-4 rounded-2xl"
          style={{ backgroundColor: "rgba(186,215,151,0.10)" }}
        >
          <div
            className="mb-2"
            style={{
              fontFamily: "var(--unfurl-font-mono)",
              fontSize: "8px",
              fontWeight: 500,
              letterSpacing: "2px",
              textTransform: "uppercase",
              color: "#5C3A2E",
            }}
          >
            Progressive Disclosure
          </div>
          <p
            style={{
              fontFamily: "var(--unfurl-font-body)",
              fontSize: "13px",
              fontWeight: 400,
              lineHeight: 1.5,
              color: "rgba(42,8,24,0.65)",
            }}
          >
            This pattern prevents overwhelming new users while maintaining motivation. Users see their
            completed achievements, their next goal with clear progress, and a single teaser of what
            comes next. Future tiers remain hidden until they're closer to unlocking them.
          </p>
        </div>
      </div>

      {/* Tier breakdown */}
      <div className="px-5 mb-8">
        <div
          className="mb-4"
          style={{
            fontFamily: "var(--unfurl-font-mono)",
            fontSize: "10px",
            fontWeight: 500,
            letterSpacing: "2px",
            textTransform: "uppercase",
            color: "rgba(42,8,24,0.45)",
          }}
        >
          All Tiers
        </div>
        <div
          className="p-4 rounded-2xl space-y-3"
          style={{
            backgroundColor: "#FFFFFF",
            border: "1px solid rgba(0,0,0,0.06)",
          }}
        >
          {sampleTiers.map((tier) => (
            <div key={tier.id} className="flex items-center justify-between">
              <div
                style={{
                  fontFamily: "var(--unfurl-font-display)",
                  fontSize: "14px",
                  fontWeight: 600,
                  color: "var(--unfurl-dark)",
                }}
              >
                {tier.name}
              </div>
              <div
                style={{
                  fontFamily: "var(--unfurl-font-mono)",
                  fontSize: "9px",
                  fontWeight: 500,
                  letterSpacing: "1.5px",
                  textTransform: "uppercase",
                  color: "rgba(42,8,24,0.45)",
                }}
              >
                Day {tier.dayMilestone}
              </div>
            </div>
          ))}
        </div>
      </div>

      <BottomTabs />
    </div>
  );
}
import React from "react";
import { BadgeGrid, type Badge } from "./BadgeGrid";
import { BottomTabs } from "./BottomTabs";

export function BadgeGridDemo() {
  // Sample badge data
  const sampleBadges: Badge[] = [
    {
      id: "1",
      name: "Green Thumb",
      icon: "leaf",
      earned: true,
    },
    {
      id: "2",
      name: "30-Day Streak",
      icon: "fire",
      earned: true,
    },
    {
      id: "3",
      name: "Memory Keeper",
      icon: "camera",
      earned: true,
    },
    {
      id: "4",
      name: "Daily Ritual",
      icon: "calendar",
      earned: false,
      hint: "Tend 30 days in a row",
    },
    {
      id: "5",
      name: "Water Wise",
      icon: "droplet",
      earned: true,
    },
    {
      id: "6",
      name: "New Growth",
      icon: "sprout",
      earned: false,
      hint: "Add 10 plants",
    },
    {
      id: "7",
      name: "Plant Expert",
      icon: "award",
      earned: false,
      hint: "Tend 100 times",
    },
    {
      id: "8",
      name: "Plant Parent",
      icon: "heart",
      earned: true,
    },
    {
      id: "9",
      name: "Shining Star",
      icon: "sparkles",
      earned: false,
      hint: "Earn 5 badges",
    },
    {
      id: "10",
      name: "Sun Seeker",
      icon: "sun",
      earned: true,
    },
    {
      id: "11",
      name: "Knowledge Keeper",
      icon: "book",
      earned: false,
      hint: "Read 20 care guides",
    },
    {
      id: "12",
      name: "Greenhouse",
      icon: "leaf",
      earned: false,
      hint: "Grow 20+ plants",
    },
  ];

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
          Badge Grid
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
          A 4-column achievement display for profiles. Earned badges show icons on tinted backgrounds,
          locked badges show lock icon with hints.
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
              "4-column grid layout with square tiles",
              "16px rounded corners on tiles",
              "Earned: Icon on tinted background",
              "Locked: Lock icon + hint text",
              "Tiny uppercase mono labels (8px)",
              "Deep plum and matcha color tints",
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

      {/* Stats summary */}
      <div className="px-5 mb-6">
        <div className="flex gap-3">
          <div
            className="flex-1 p-4 rounded-2xl text-center"
            style={{ backgroundColor: "rgba(79,12,40,0.08)" }}
          >
            <div
              style={{
                fontFamily: "var(--unfurl-font-display)",
                fontSize: "28px",
                fontWeight: 600,
                color: "#4F0C28",
              }}
            >
              {sampleBadges.filter((b) => b.earned).length}
            </div>
            <div
              className="mt-1"
              style={{
                fontFamily: "var(--unfurl-font-mono)",
                fontSize: "8px",
                fontWeight: 500,
                letterSpacing: "1.5px",
                textTransform: "uppercase",
                color: "rgba(42,8,24,0.45)",
              }}
            >
              Earned
            </div>
          </div>
          <div
            className="flex-1 p-4 rounded-2xl text-center"
            style={{ backgroundColor: "rgba(42,8,24,0.04)" }}
          >
            <div
              style={{
                fontFamily: "var(--unfurl-font-display)",
                fontSize: "28px",
                fontWeight: 600,
                color: "rgba(42,8,24,0.45)",
              }}
            >
              {sampleBadges.filter((b) => !b.earned).length}
            </div>
            <div
              className="mt-1"
              style={{
                fontFamily: "var(--unfurl-font-mono)",
                fontSize: "8px",
                fontWeight: 500,
                letterSpacing: "1.5px",
                textTransform: "uppercase",
                color: "rgba(42,8,24,0.45)",
              }}
            >
              Locked
            </div>
          </div>
        </div>
      </div>

      {/* Badge Grid */}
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
          Full Collection
        </div>
        <BadgeGrid badges={sampleBadges} />
      </div>

      {/* Earned badges only */}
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
          All Earned
        </div>
        <BadgeGrid badges={sampleBadges.filter((b) => b.earned)} />
      </div>

      {/* Usage example */}
      <div className="px-5 mb-8">
        <div
          className="p-4 rounded-2xl"
          style={{ backgroundColor: "rgba(186,215,151,0.10)" }}
        >
          <div
            className="mb-2"
            style={{
              fontFamily: "var(--unfurl-font-mono)",
              fontSize: "10px",
              fontWeight: 500,
              letterSpacing: "2px",
              textTransform: "uppercase",
              color: "#5C3A2E",
            }}
          >
            Usage Notes
          </div>
          <ul className="space-y-2">
            {[
              "Tappable tiles can open detail modals",
              "Locked badges provide motivation",
              "Icons auto-tint based on type",
              "Grid is responsive to container width",
            ].map((note, i) => (
              <li
                key={i}
                style={{
                  fontFamily: "var(--unfurl-font-body)",
                  fontSize: "13px",
                  fontWeight: 400,
                  lineHeight: 1.5,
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
                {note}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Available icons */}
      <div className="px-5 mb-8">
        <div
          className="p-4 rounded-2xl"
          style={{ backgroundColor: "#FFFFFF", border: "1px solid rgba(0,0,0,0.06)" }}
        >
          <div
            className="mb-3"
            style={{
              fontFamily: "var(--unfurl-font-mono)",
              fontSize: "8px",
              fontWeight: 500,
              letterSpacing: "2px",
              textTransform: "uppercase",
              color: "rgba(42,8,24,0.45)",
            }}
          >
            Available Icons
          </div>
          <div
            style={{
              fontFamily: "var(--unfurl-font-mono)",
              fontSize: "11px",
              fontWeight: 400,
              lineHeight: 1.8,
              color: "rgba(42,8,24,0.55)",
            }}
          >
            leaf • calendar • camera • fire • droplet • sprout • award • heart • sparkles • sun • book
          </div>
        </div>
      </div>

      <BottomTabs />
    </div>
  );
}
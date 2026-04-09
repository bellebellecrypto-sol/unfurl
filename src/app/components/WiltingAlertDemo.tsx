import React from "react";
import { useNavigate } from "react-router";
import { WiltingAlertCard } from "./WiltingAlertCard";
import { BottomTabs } from "./BottomTabs";

export function WiltingAlertDemo() {
  const navigate = useNavigate();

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
          Alert Card Demo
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
          Wilting Alert
        </h1>
      </div>

      {/* Card variations */}
      <div className="flex flex-col gap-6">
        <WiltingAlertCard
          plantName="Fern"
          quote="I'm wilting here... could use some attention."
          onTendNow={() => alert("Navigating to tend flow...")}
        />

        <WiltingAlertCard
          plantName="Monstera"
          quote="Oh, you remembered me. Cool. I was just... drooping a little."
          onTendNow={() => alert("Tend Monstera")}
        />

        <WiltingAlertCard
          plantName="Pothos"
          quote="Dramatic? Me? I'm literally dying."
          onTendNow={() => alert("Tend Pothos")}
        />
      </div>

      <BottomTabs />
    </div>
  );
}

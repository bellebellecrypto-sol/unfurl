import React, { useState } from "react";
import { NoticeCapture } from "./NoticeCapture";
import { BottomTabs } from "./BottomTabs";
import { type Mood } from "./plantData";

export function NoticeCaptureDemo() {
  const [showCapture, setShowCapture] = useState(false);
  const [currentPlant, setCurrentPlant] = useState("Fern");
  const [currentMood, setCurrentMood] = useState<Mood>("settled");
  const [lastObservation, setLastObservation] = useState("");

  const examples: { plant: string; mood: Mood }[] = [
    { plant: "Fern", mood: "settled" },
    { plant: "Monstera", mood: "glowing" },
    { plant: "Snake Plant", mood: "parched" },
    { plant: "Pothos", mood: "wilting" },
  ];

  const handleDemo = (plant: string, mood: Mood) => {
    setCurrentPlant(plant);
    setCurrentMood(mood);
    setShowCapture(true);
  };

  const handleSubmit = (observation: string) => {
    setLastObservation(observation);
    setShowCapture(false);
  };

  const handleSkip = () => {
    setShowCapture(false);
  };

  if (showCapture) {
    return (
      <NoticeCapture
        plantName={currentPlant}
        mood={currentMood}
        onSubmit={handleSubmit}
        onSkip={handleSkip}
      />
    );
  }

  return (
    <div
      className="min-h-screen max-w-md mx-auto pb-24 px-5"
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
          Notice Capture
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
          An intimate observation capture screen for plant care rituals. Full screen with
          mood-tinted gradient, large text field, and quick-tap shortcuts.
        </p>
      </div>

      {/* Design specs */}
      <div
        className="p-4 rounded-2xl mb-6"
        style={{ backgroundColor: "rgba(42,8,24,0.04)" }}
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
          Features
        </div>
        <ul className="space-y-2">
          {[
            "Full-screen mood-tinted gradient background",
            "Large open text field with italic placeholder",
            "Quick-tap option pills as shortcuts",
            "Continue button appears when text is entered",
            "Skip to care link at bottom",
            "Journal-like feel, unhurried pace",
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

      {/* Last observation */}
      {lastObservation && (
        <div className="mb-6 p-4 rounded-2xl" style={{ backgroundColor: "rgba(186,215,151,0.12)" }}>
          <div
            className="mb-2"
            style={{
              fontFamily: "var(--unfurl-font-mono)",
              fontSize: "8px",
              fontWeight: 500,
              letterSpacing: "1.5px",
              textTransform: "uppercase",
              color: "#5C3A2E",
            }}
          >
            Last Observation
          </div>
          <p
            style={{
              fontFamily: "var(--unfurl-font-body)",
              fontSize: "14px",
              fontWeight: 400,
              fontStyle: "italic",
              lineHeight: 1.6,
              color: "rgba(42,8,24,0.75)",
            }}
          >
            "{lastObservation}"
          </p>
        </div>
      )}

      {/* Examples */}
      <div className="mb-6">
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
          Try Different Moods
        </div>
        <div className="grid grid-cols-2 gap-3">
          {examples.map((example, i) => (
            <button
              key={i}
              onClick={() => handleDemo(example.plant, example.mood)}
              className="p-4 text-left transition-transform active:scale-[0.97]"
              style={{
                borderRadius: "16px",
                backgroundColor: "#FFFFFF",
                border: "1px solid rgba(0,0,0,0.06)",
              }}
            >
              <div
                style={{
                  fontFamily: "var(--unfurl-font-display)",
                  fontSize: "16px",
                  fontWeight: 600,
                  color: "var(--unfurl-dark)",
                }}
              >
                {example.plant}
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
                {example.mood}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Usage notes */}
      <div className="p-4 rounded-2xl" style={{ backgroundColor: "rgba(186,215,151,0.10)" }}>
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
          Design Intent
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
          This screen encourages mindful observation without pressure. The gradient background creates
          a calm transition, the large text field invites reflection, and quick options provide
          friction-free alternatives. The "Skip to care" option respects users who want to move
          forward without journaling.
        </p>
      </div>

      <BottomTabs />
    </div>
  );
}

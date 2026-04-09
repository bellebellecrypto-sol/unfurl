import React, { useState } from "react";
import { useNavigate } from "react-router";
import { BreathingLoader } from "./BreathingLoader";
import { BottomTabs } from "./BottomTabs";
import { type Mood } from "./plantData";
import { ChevronRight } from "lucide-react";

export function BreathingLoaderDemo() {
  const navigate = useNavigate();
  const [showLoader, setShowLoader] = useState(false);
  const [currentMood, setCurrentMood] = useState<Mood>("settled");
  const [currentPlant, setCurrentPlant] = useState("Fern");

  const examples: { plant: string; mood: Mood; description: string }[] = [
    { plant: "Fern", mood: "settled", description: "Calm matcha green breathing circle" },
    { plant: "Monstera", mood: "glowing", description: "Deep plum for a thriving plant" },
    { plant: "Snake Plant", mood: "parched", description: "Warm brown when thirsty" },
    { plant: "Pothos", mood: "wilting", description: "Red alert for urgent care" },
    { plant: "Jade", mood: "dormant", description: "Slate blue for winter rest" },
  ];

  const handleDemo = (plant: string, mood: Mood) => {
    setCurrentPlant(plant);
    setCurrentMood(mood);
    setShowLoader(true);
  };

  const handleComplete = () => {
    setShowLoader(false);
  };

  const handleSkip = () => {
    setShowLoader(false);
  };

  if (showLoader) {
    return (
      <BreathingLoader
        plantName={currentPlant}
        mood={currentMood}
        duration={3000}
        onComplete={handleComplete}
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
          Breathing Loader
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
          A mindful arrival state for plant care rituals. Features a breathing circle with mood-tinted
          border and 3-second progress arc.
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
            "Breathing circle animation (expand/contract)",
            "Mood-tinted soft border and inner glow",
            "Thin circular progress arc (3 seconds)",
            "Personalized italic message",
            "Skip button in top-right (20% opacity)",
            "Deep cream background (#F2EEE8)",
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

      {/* Examples */}
      <div className="space-y-3">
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
        {examples.map((example, i) => (
          <button
            key={i}
            onClick={() => handleDemo(example.plant, example.mood)}
            className="w-full p-4 text-left transition-transform active:scale-[0.97]"
            style={{
              borderRadius: "16px",
              backgroundColor: "#FFFFFF",
              border: "1px solid rgba(0,0,0,0.06)",
            }}
          >
            <div className="flex items-center justify-between">
              <div className="flex-1">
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
                    fontFamily: "var(--unfurl-font-body)",
                    fontSize: "12px",
                    fontWeight: 400,
                    color: "rgba(42,8,24,0.45)",
                  }}
                >
                  {example.description}
                </div>
              </div>
              <ChevronRight
                className="w-5 h-5 shrink-0 ml-3"
                style={{ color: "rgba(42,8,24,0.25)" }}
              />
            </div>
          </button>
        ))}
      </div>

      {/* Usage note */}
      <div className="mt-8 p-4 rounded-2xl" style={{ backgroundColor: "rgba(186,215,151,0.10)" }}>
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
          Usage Notes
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
          This component creates a mindful pause before plant care rituals. The breathing animation
          encourages users to slow down and be present. The 3-second duration provides just enough
          time to transition mindfully without causing friction.
        </p>
      </div>

      <BottomTabs />
    </div>
  );
}
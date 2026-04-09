import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sprout, Frown, Sparkles } from "lucide-react";
import { type Mood, moodConfig } from "./plantData";

interface NoticeCaptureProps {
  plantName: string;
  mood?: Mood;
  onSubmit: (observation: string) => void;
  onSkip: () => void;
}

const quickOptions = [
  { id: "new-leaf", label: "New leaf", Icon: Sprout },
  { id: "droopy", label: "Looks droopy", Icon: Frown },
  { id: "all-good", label: "All good", Icon: Sparkles },
];

/**
 * NoticeCapture - Intimate observation capture for plant care rituals
 * 
 * Design:
 * - Full screen with mood-tinted gradient background
 * - Large open text field with italic placeholder
 * - Quick-tap option pills as shortcuts
 * - "Skip to care" link at bottom
 * - Journal-like feel, unhurried
 * 
 * Usage:
 * ```tsx
 * <NoticeCapture
 *   plantName="Fern"
 *   mood="settled"
 *   onSubmit={(text) => console.log(text)}
 *   onSkip={() => console.log('skipped')}
 * />
 * ```
 */
export function NoticeCapture({
  plantName,
  mood = "settled",
  onSubmit,
  onSkip,
}: NoticeCaptureProps) {
  const [observation, setObservation] = useState("");
  const config = moodConfig[mood];

  const handleQuickSelect = (option: string) => {
    setObservation(option);
  };

  const handleSubmit = () => {
    if (observation.trim()) {
      onSubmit(observation);
    }
  };

  return (
    <div
      className="fixed inset-0 flex flex-col"
      style={{
        background: `linear-gradient(180deg, rgba(242,238,232,1) 0%, ${config.bgFull}15 100%)`,
        paddingTop: "env(safe-area-inset-top, 0px)",
        paddingBottom: "env(safe-area-inset-bottom, 0px)",
      }}
    >
      {/* Content wrapper */}
      <div className="flex-1 flex flex-col justify-center px-6 pb-20">
        {/* Prompt */}
        <div className="mb-8 text-center">
          <h1
            className="mb-2"
            style={{
              fontFamily: "var(--unfurl-font-display)",
              fontSize: "28px",
              fontWeight: 600,
              lineHeight: 1.2,
              color: "var(--unfurl-dark)",
            }}
          >
            What do you notice?
          </h1>
          <p
            style={{
              fontFamily: "var(--unfurl-font-body)",
              fontSize: "15px",
              fontWeight: 400,
              fontStyle: "italic",
              color: "rgba(42,8,24,0.55)",
            }}
          >
            Take a moment with {plantName}
          </p>
        </div>

        {/* Text field */}
        <textarea
          value={observation}
          onChange={(e) => setObservation(e.target.value)}
          placeholder={`What do you notice about ${plantName} today?`}
          className="w-full p-6 rounded-3xl resize-none mb-6 transition-all duration-200 focus:outline-none"
          style={{
            fontFamily: "var(--unfurl-font-body)",
            fontSize: "16px",
            fontWeight: 400,
            fontStyle: observation ? "normal" : "italic",
            lineHeight: 1.6,
            color: "rgba(42,8,24,0.85)",
            backgroundColor: "rgba(255,255,255,0.75)",
            backdropFilter: "blur(10px)",
            border: "1px solid rgba(42,8,24,0.08)",
            minHeight: "160px",
            maxHeight: "240px",
            boxShadow: "0 4px 12px rgba(42,8,24,0.04)",
          }}
        />

        {/* Quick options */}
        <div className="mb-8">
          <div
            className="mb-3 text-center"
            style={{
              fontFamily: "var(--unfurl-font-mono)",
              fontSize: "10px",
              fontWeight: 500,
              letterSpacing: "1.5px",
              textTransform: "uppercase",
              color: "rgba(42,8,24,0.6)",
            }}
          >
            Or tap a quick note
          </div>
          <div className="flex gap-3 justify-center flex-wrap">
            {quickOptions.map((option) => (
              <button
                key={option.id}
                onClick={() => handleQuickSelect(option.label)}
                className="px-5 py-3 rounded-full transition-all active:scale-95"
                style={{
                  backgroundColor:
                    observation === option.label
                      ? "rgba(79,12,40,0.12)"
                      : "rgba(255,255,255,0.60)",
                  border:
                    observation === option.label
                      ? "1px solid rgba(79,12,40,0.25)"
                      : "1px solid rgba(42,8,24,0.12)",
                  fontFamily: "var(--unfurl-font-body)",
                  fontSize: "14px",
                  fontWeight: 500,
                  color: "rgba(42,8,24,0.75)",
                  backdropFilter: "blur(4px)",
                }}
              >
                <span className="mr-2"><option.Icon className="inline w-3.5 h-3.5" strokeWidth={1.5} /></span>
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* Continue button */}
        <AnimatePresence>
          {observation.trim() && (
            <motion.button
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              onClick={handleSubmit}
              className="w-full py-4 rounded-full transition-all active:scale-[0.98] mb-3"
              style={{
                fontFamily: "var(--unfurl-font-mono)",
                fontSize: "11px",
                fontWeight: 500,
                letterSpacing: "1.5px",
                textTransform: "uppercase",
                color: "#FFFFFF",
                backgroundColor: "#4F0C28",
              }}
            >
              Continue
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Skip link at bottom */}
      <div className="text-center pb-8">
        <button
          onClick={onSkip}
          className="transition-all duration-200 hover:opacity-70 active:scale-95"
          style={{
            fontFamily: "var(--unfurl-font-mono)",
            fontSize: "10px",
            fontWeight: 500,
            letterSpacing: "1.5px",
            textTransform: "uppercase",
            color: "rgba(42,8,24,0.6)",
          }}
        >
          Skip to care
        </button>
      </div>
    </div>
  );
}
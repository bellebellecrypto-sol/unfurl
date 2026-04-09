import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { SecondaryButton } from "./SecondaryButton";
import { BottomTabs } from "./BottomTabs";
import { ArrowRight } from "lucide-react";

export function SecondaryButtonDemo() {
  const [step, setStep] = useState(1);
  const totalSteps = 5;
  const [showToast, setShowToast] = useState(false);

  const handleSkip = () => {
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  };

  const handlePrimary = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    }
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
          Secondary Button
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
          A subordinate text button for task flows. Visually secondary to primary CTAs with
          subtle pill border.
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
              fontSize: "8px",
              fontWeight: 500,
              letterSpacing: "2px",
              textTransform: "uppercase",
              color: "rgba(42,8,24,0.45)",
            }}
          >
            Design Specs
          </div>
          <div className="space-y-2">
            {[
              { label: "Typography", value: "10px uppercase mono, 2px letter-spacing" },
              { label: "Disabled State", value: "15% opacity, no border" },
              { label: "Enabled State", value: "Deep plum border at 40% opacity" },
              { label: "Hierarchy", value: "Visually subordinate to primary CTAs" },
            ].map((spec) => (
              <div key={spec.label} className="flex justify-between items-start gap-4">
                <div
                  style={{
                    fontFamily: "var(--unfurl-font-body)",
                    fontSize: "13px",
                    fontWeight: 600,
                    color: "rgba(42,8,24,0.65)",
                  }}
                >
                  {spec.label}
                </div>
                <div
                  className="text-right"
                  style={{
                    fontFamily: "var(--unfurl-font-body)",
                    fontSize: "12px",
                    fontWeight: 400,
                    color: "rgba(42,8,24,0.45)",
                  }}
                >
                  {spec.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* States Showcase */}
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
          Button States
        </div>
        <div className="space-y-6">
          {/* Enabled State */}
          <div>
            <div
              className="mb-2"
              style={{
                fontFamily: "var(--unfurl-font-body)",
                fontSize: "14px",
                fontWeight: 600,
                color: "var(--unfurl-dark)",
              }}
            >
              Enabled
            </div>
            <div className="flex flex-col items-center py-6 rounded-2xl" style={{ backgroundColor: "#FFFFFF" }}>
              <SecondaryButton onClick={handleSkip}>Skip remaining</SecondaryButton>
            </div>
          </div>

          {/* Disabled State */}
          <div>
            <div
              className="mb-2"
              style={{
                fontFamily: "var(--unfurl-font-body)",
                fontSize: "14px",
                fontWeight: 600,
                color: "var(--unfurl-dark)",
              }}
            >
              Disabled
            </div>
            <div className="flex flex-col items-center py-6 rounded-2xl" style={{ backgroundColor: "#FFFFFF" }}>
              <SecondaryButton disabled>Skip remaining</SecondaryButton>
            </div>
          </div>
        </div>
      </div>

      {/* Contextual Example: Task Flow */}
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
          In Context: Task Flow
        </div>
        <div
          className="p-6 rounded-2xl"
          style={{
            backgroundColor: "#FFFFFF",
            border: "1px solid rgba(0,0,0,0.06)",
          }}
        >
          {/* Progress dots */}
          <div className="flex justify-center gap-2 mb-6">
            {Array.from({ length: totalSteps }).map((_, i) => (
              <div
                key={i}
                className="w-2 h-2 rounded-full transition-all"
                style={{
                  backgroundColor: i < step ? "#4F0C28" : "rgba(42,8,24,0.15)",
                }}
              />
            ))}
          </div>

          {/* Content */}
          <div className="text-center mb-8">
            <h2
              className="mb-2"
              style={{
                fontFamily: "var(--unfurl-font-display)",
                fontSize: "24px",
                fontWeight: 600,
                color: "var(--unfurl-dark)",
              }}
            >
              Step {step} of {totalSteps}
            </h2>
            <p
              style={{
                fontFamily: "var(--unfurl-font-body)",
                fontSize: "14px",
                fontWeight: 400,
                lineHeight: 1.5,
                color: "rgba(42,8,24,0.55)",
              }}
            >
              Answer a few questions to personalize your plant care experience.
            </p>
          </div>

          {/* Primary CTA */}
          <button
            onClick={handlePrimary}
            className="w-full transition-all active:scale-[0.98] mb-3"
            style={{
              fontFamily: "var(--unfurl-font-mono)",
              fontSize: "11px",
              fontWeight: 500,
              letterSpacing: "1.5px",
              textTransform: "uppercase",
              color: "#FFFFFF",
              backgroundColor: "#4F0C28",
              border: "none",
              borderRadius: "999px",
              padding: "16px 24px",
            }}
          >
            {step === totalSteps ? "Finish" : "Continue"}
            <ArrowRight className="inline w-4 h-4 ml-2" />
          </button>

          {/* Secondary CTA */}
          <div className="flex justify-center">
            <SecondaryButton onClick={handleSkip} disabled={step === 1}>
              Skip remaining
            </SecondaryButton>
          </div>
        </div>
      </div>

      {/* Variations */}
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
          Text Variations
        </div>
        <div className="space-y-3">
          <div className="flex justify-center py-4 rounded-2xl" style={{ backgroundColor: "#FFFFFF" }}>
            <SecondaryButton onClick={() => {}}>Skip for now</SecondaryButton>
          </div>
          <div className="flex justify-center py-4 rounded-2xl" style={{ backgroundColor: "#FFFFFF" }}>
            <SecondaryButton onClick={() => {}}>Maybe later</SecondaryButton>
          </div>
          <div className="flex justify-center py-4 rounded-2xl" style={{ backgroundColor: "#FFFFFF" }}>
            <SecondaryButton onClick={() => {}}>Not now</SecondaryButton>
          </div>
          <div className="flex justify-center py-4 rounded-2xl" style={{ backgroundColor: "#FFFFFF" }}>
            <SecondaryButton onClick={() => {}} fullWidth>
              Full Width Example
            </SecondaryButton>
          </div>
        </div>
      </div>

      {/* Toast notification */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed top-20 left-1/2 -translate-x-1/2 px-6 py-3 rounded-full shadow-lg z-50"
            style={{
              backgroundColor: "#4F0C28",
              color: "#FFFFFF",
              fontFamily: "var(--unfurl-font-body)",
              fontSize: "14px",
              fontWeight: 500,
            }}
          >
            Skip action triggered
          </motion.div>
        )}
      </AnimatePresence>

      <BottomTabs />
    </div>
  );
}
import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import { type Mood, moodConfig } from "./plantData";

interface BreathingLoaderProps {
  /** Plant nickname to display in the message */
  plantName: string;
  /** Mood determines the circle's tint color */
  mood?: Mood;
  /** Duration of the loading ritual in milliseconds */
  duration?: number;
  /** Callback when the ritual completes */
  onComplete?: () => void;
  /** Callback when skip is clicked */
  onSkip?: () => void;
}

/**
 * BreathingLoader - A centered full-screen arrival state for plant care rituals
 * 
 * Features:
 * - Breathing circle animation (expand/contract)
 * - Mood-tinted border
 * - 3-second circular progress arc
 * - Personalized italic message
 * - Skip button in top-right
 */
export function BreathingLoader({
  plantName,
  mood = "settled",
  duration = 3000,
  onComplete,
  onSkip,
}: BreathingLoaderProps) {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);
  const circleRadius = 56;
  const strokeWidth = 2;
  const normalizedRadius = circleRadius - strokeWidth / 2;
  const circumference = normalizedRadius * 2 * Math.PI;

  useEffect(() => {
    const startTime = Date.now();
    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const newProgress = Math.min((elapsed / duration) * 100, 100);
      setProgress(newProgress);

      if (newProgress >= 100) {
        clearInterval(interval);
        setIsExiting(true);
        setTimeout(() => {
          onComplete?.();
        }, 500);
      }
    }, 16); // ~60fps

    return () => clearInterval(interval);
  }, [duration, onComplete]);

  const strokeDashoffset = circumference - (progress / 100) * circumference;
  const moodColor = moodConfig[mood].bgFull;

  const handleSkip = () => {
    setIsExiting(true);
    setTimeout(() => {
      onSkip?.();
    }, 300);
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: isExiting ? 0 : 1 }}
      transition={{ duration: isExiting ? 0.3 : 0.5 }}
      style={{
        backgroundColor: "#F2EEE8",
        paddingTop: "env(safe-area-inset-top, 0px)",
      }}
    >
      {/* Skip button */}
      {onSkip && (
        <button
          onClick={handleSkip}
          className="absolute top-6 right-6 transition-all duration-200 hover:opacity-60 active:opacity-100"
          style={{
            fontFamily: "var(--unfurl-font-mono)",
            fontSize: "10px",
            fontWeight: 500,
            letterSpacing: "2px",
            textTransform: "uppercase",
            color: "rgba(42,8,24,0.20)",
            marginTop: "env(safe-area-inset-top, 0px)",
          }}
        >
          Skip
        </button>
      )}

      {/* Centered breathing circle */}
      <div className="flex flex-col items-center">
        {/* Circle with progress arc */}
        <div className="relative" style={{ width: circleRadius * 2, height: circleRadius * 2 }}>
          {/* Breathing circle */}
          <motion.div
            className="absolute inset-0 rounded-full"
            style={{
              border: `3px solid ${moodColor}`,
              opacity: 0.15,
            }}
            animate={{
              scale: [1, 1.12, 1],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          {/* Progress arc (SVG) */}
          <svg
            className="absolute inset-0 -rotate-90"
            width={circleRadius * 2}
            height={circleRadius * 2}
          >
            {/* Background circle */}
            <circle
              cx={circleRadius}
              cy={circleRadius}
              r={normalizedRadius}
              fill="none"
              stroke="rgba(42,8,24,0.06)"
              strokeWidth={strokeWidth}
            />
            {/* Progress circle */}
            <circle
              cx={circleRadius}
              cy={circleRadius}
              r={normalizedRadius}
              fill="none"
              stroke={moodColor}
              strokeWidth={strokeWidth}
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              style={{
                transition: "stroke-dashoffset 0.1s linear",
              }}
            />
          </svg>

          {/* Inner glow */}
          <motion.div
            className="absolute inset-0 rounded-full"
            style={{
              backgroundColor: moodColor,
              opacity: 0.08,
              margin: "12px",
            }}
            animate={{
              opacity: [0.08, 0.14, 0.08],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </div>

        {/* Message */}
        <motion.p
          className="mt-8 px-8 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          style={{
            fontFamily: "var(--unfurl-font-body)",
            fontSize: "16px",
            fontWeight: 400,
            fontStyle: "italic",
            lineHeight: 1.4,
            color: "rgba(42,8,24,0.55)",
          }}
        >
          Take a moment with {plantName}.
        </motion.p>
      </div>
    </motion.div>
  );
}
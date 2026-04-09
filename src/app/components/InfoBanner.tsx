import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Snowflake, Shield, X } from "lucide-react";

export type BannerIcon = "snowflake" | "shield";

interface InfoBannerProps {
  /** Icon to display on the left */
  icon?: BannerIcon;
  /** Banner message text */
  message: string;
  /** Left border accent color (default: matcha green) */
  accentColor?: string;
  /** Callback when banner is dismissed */
  onDismiss?: () => void;
  /** Optional className */
  className?: string;
}

const iconMap = {
  snowflake: Snowflake,
  shield: Shield,
};

/**
 * InfoBanner - A gentle notification banner for the home screen
 * 
 * Design:
 * - Warm cream background with soft left border
 * - Icon + text in body font (14px)
 * - Dismissable with small ✕
 * - Subtle, reassuring tone
 * 
 * Usage:
 * ```tsx
 * <InfoBanner
 *   icon="snowflake"
 *   message="Your streak is safe tonight — 1 freeze remaining."
 *   onDismiss={() => {}}
 * />
 * ```
 */
export function InfoBanner({
  icon = "snowflake",
  message,
  accentColor = "#BAD797",
  onDismiss,
  className = "",
}: InfoBannerProps) {
  const [isDismissed, setIsDismissed] = useState(false);

  const handleDismiss = () => {
    setIsDismissed(true);
    setTimeout(() => onDismiss?.(), 300);
  };

  const Icon = iconMap[icon];

  return (
    <AnimatePresence>
      {!isDismissed && (
        <motion.div
          initial={{ opacity: 0, height: 0, marginBottom: 0 }}
          animate={{ opacity: 1, height: "auto", marginBottom: 0 }}
          exit={{ opacity: 0, height: 0, marginBottom: 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className={className}
        >
          <div
            className="flex items-start gap-3 p-4 rounded-2xl"
            style={{
              backgroundColor: "rgba(242,238,232,0.60)",
              borderLeft: `3px solid ${accentColor}`,
            }}
          >
            {/* Icon */}
            <Icon
              className="w-5 h-5 shrink-0 mt-0.5"
              style={{
                color: accentColor,
                strokeWidth: 1.5,
              }}
            />

            {/* Message */}
            <p
              className="flex-1"
              style={{
                fontFamily: "var(--unfurl-font-body)",
                fontSize: "14px",
                fontWeight: 400,
                lineHeight: 1.5,
                color: "rgba(42,8,24,0.75)",
              }}
            >
              {message}
            </p>

            {/* Dismiss button */}
            {onDismiss && (
              <button
                onClick={handleDismiss}
                className="shrink-0 transition-all duration-200 hover:opacity-70 active:scale-90 -mt-0.5 -mr-1"
                style={{
                  opacity: 0.45,
                }}
              >
                <X
                  className="w-4 h-4"
                  style={{
                    color: "rgba(42,8,24,0.55)",
                    strokeWidth: 2,
                  }}
                />
              </button>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
import { motion } from "motion/react";
import { Check, Lock, Sprout, MessageCircle, Compass, BookOpen, Award } from "lucide-react";

export type UnlockIcon = "sprout" | "message" | "compass" | "book" | "award";

export interface UnlockTier {
  id: string;
  name: string;
  icon: UnlockIcon;
  dayMilestone: number;
  description: string;
  unlocked: boolean;
}

interface ProgressiveUnlockListProps {
  tiers: UnlockTier[];
  currentDays: number;
}

const iconMap = {
  sprout: Sprout,
  message: MessageCircle,
  compass: Compass,
  book: BookOpen,
  award: Award,
};

/**
 * ProgressiveUnlockList - A progressive disclosure component for tier unlocks
 * 
 * Features:
 * - Unlocked rows: full description + checkmark
 * - Next-to-unlock row: progress bar + days remaining
 * - Locked rows: blurred teaser text + lock icon
 * - Rows below next unlock: hidden entirely
 * 
 * Usage:
 * ```tsx
 * <ProgressiveUnlockList
 *   tiers={tierData}
 *   currentDays={15}
 * />
 * ```
 */
export function ProgressiveUnlockList({ tiers, currentDays }: ProgressiveUnlockListProps) {
  // Find the next tier to unlock
  const nextTierIndex = tiers.findIndex((tier) => !tier.unlocked);
  const nextTier = nextTierIndex >= 0 ? tiers[nextTierIndex] : null;

  return (
    <div className="space-y-3">
      {tiers.map((tier, index) => {
        const isUnlocked = tier.unlocked;
        const isNext = nextTier?.id === tier.id;
        const isLockedButVisible = !isUnlocked && !isNext && index === nextTierIndex + 1;
        const isHidden = !isUnlocked && !isNext && index > nextTierIndex + 1;

        // Don't render hidden tiers
        if (isHidden) return null;

        return (
          <motion.div
            key={tier.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08, duration: 0.3 }}
          >
            <TierRow
              tier={tier}
              isUnlocked={isUnlocked}
              isNext={isNext}
              isLockedButVisible={isLockedButVisible}
              currentDays={currentDays}
            />
          </motion.div>
        );
      })}
    </div>
  );
}

interface TierRowProps {
  tier: UnlockTier;
  isUnlocked: boolean;
  isNext: boolean;
  isLockedButVisible: boolean;
  currentDays: number;
}

function TierRow({ tier, isUnlocked, isNext, isLockedButVisible, currentDays }: TierRowProps) {
  const Icon = iconMap[tier.icon];
  const daysRemaining = tier.dayMilestone - currentDays;
  const progress = isNext ? Math.min((currentDays / tier.dayMilestone) * 100, 100) : 0;

  // Unlocked tier
  if (isUnlocked) {
    return (
      <div
        className="p-4 rounded-2xl"
        style={{
          backgroundColor: "#FFFFFF",
          border: "1px solid rgba(79,12,40,0.12)",
        }}
      >
        <div className="flex items-start gap-3">
          {/* Icon */}
          <div
            className="shrink-0 w-10 h-10 rounded-xl flex items-center justify-center"
            style={{
              backgroundColor: "rgba(79,12,40,0.12)",
            }}
          >
            <Icon className="w-5 h-5" style={{ color: "#4F0C28", strokeWidth: 1.5 }} />
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2 mb-1">
              <div>
                <div
                  style={{
                    fontFamily: "var(--unfurl-font-display)",
                    fontSize: "16px",
                    fontWeight: 600,
                    color: "var(--unfurl-dark)",
                    lineHeight: 1.2,
                  }}
                >
                  {tier.name}
                </div>
                <div
                  className="mt-0.5"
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
              <Check
                className="w-5 h-5 shrink-0"
                style={{ color: "#5C8542", strokeWidth: 2 }}
              />
            </div>
            <p
              className="mt-2"
              style={{
                fontFamily: "var(--unfurl-font-body)",
                fontSize: "13px",
                fontWeight: 400,
                lineHeight: 1.5,
                color: "rgba(42,8,24,0.65)",
              }}
            >
              {tier.description}
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Next to unlock
  if (isNext) {
    return (
      <div
        className="p-4 rounded-2xl"
        style={{
          backgroundColor: "#FFFFFF",
          border: "2px solid rgba(79,12,40,0.20)",
        }}
      >
        <div className="flex items-start gap-3">
          {/* Icon */}
          <div
            className="shrink-0 w-10 h-10 rounded-xl flex items-center justify-center"
            style={{
              backgroundColor: "rgba(79,12,40,0.08)",
            }}
          >
            <Icon className="w-5 h-5" style={{ color: "#4F0C28", strokeWidth: 1.5 }} />
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2 mb-1">
              <div>
                <div
                  style={{
                    fontFamily: "var(--unfurl-font-display)",
                    fontSize: "16px",
                    fontWeight: 600,
                    color: "var(--unfurl-dark)",
                    lineHeight: 1.2,
                  }}
                >
                  {tier.name}
                </div>
                <div
                  className="mt-0.5"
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
            </div>

            {/* Progress bar */}
            <div className="mt-3">
              <div
                className="h-2 rounded-full overflow-hidden"
                style={{ backgroundColor: "rgba(42,8,24,0.08)" }}
              >
                <motion.div
                  className="h-full rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  style={{
                    backgroundColor: "#4F0C28",
                  }}
                />
              </div>
              <div
                className="mt-2"
                style={{
                  fontFamily: "var(--unfurl-font-body)",
                  fontSize: "12px",
                  fontWeight: 500,
                  color: "#4F0C28",
                }}
              >
                {daysRemaining} {daysRemaining === 1 ? "day" : "days"} to unlock
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Locked but visible (blurred teaser)
  if (isLockedButVisible) {
    return (
      <div
        className="p-4 rounded-2xl relative overflow-hidden"
        style={{
          backgroundColor: "rgba(42,8,24,0.04)",
          border: "1px solid rgba(42,8,24,0.08)",
        }}
      >
        <div className="flex items-start gap-3">
          {/* Icon */}
          <div
            className="shrink-0 w-10 h-10 rounded-xl flex items-center justify-center"
            style={{
              backgroundColor: "rgba(42,8,24,0.06)",
            }}
          >
            <Icon className="w-5 h-5" style={{ color: "rgba(42,8,24,0.25)", strokeWidth: 1.5 }} />
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2 mb-1">
              <div>
                <div
                  style={{
                    fontFamily: "var(--unfurl-font-display)",
                    fontSize: "16px",
                    fontWeight: 600,
                    color: "rgba(42,8,24,0.35)",
                    lineHeight: 1.2,
                  }}
                >
                  {tier.name}
                </div>
                <div
                  className="mt-0.5"
                  style={{
                    fontFamily: "var(--unfurl-font-mono)",
                    fontSize: "9px",
                    fontWeight: 500,
                    letterSpacing: "1.5px",
                    textTransform: "uppercase",
                    color: "rgba(42,8,24,0.30)",
                  }}
                >
                  Day {tier.dayMilestone}
                </div>
              </div>
            </div>

            {/* Blurred teaser text */}
            <div className="mt-2 relative">
              <p
                className="blur-sm select-none"
                style={{
                  fontFamily: "var(--unfurl-font-body)",
                  fontSize: "13px",
                  fontWeight: 400,
                  lineHeight: 1.5,
                  color: "rgba(42,8,24,0.40)",
                  overflow: "hidden",
                  display: "-webkit-box",
                  WebkitLineClamp: 1,
                  WebkitBoxOrient: "vertical",
                }}
              >
                {tier.description}
              </p>
              {/* Lock icon overlay */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div
                  className="px-2 py-1 rounded-full flex items-center gap-1.5"
                  style={{
                    backgroundColor: "rgba(242,238,232,0.85)",
                    backdropFilter: "blur(4px)",
                  }}
                >
                  <Lock className="w-3 h-3" style={{ color: "rgba(42,8,24,0.45)", strokeWidth: 2 }} />
                  <span
                    style={{
                      fontFamily: "var(--unfurl-font-mono)",
                      fontSize: "9px",
                      fontWeight: 500,
                      letterSpacing: "1px",
                      textTransform: "uppercase" as const,
                      color: tier.unlocked ? "rgba(42,8,24,0.35)" : "rgba(42,8,24,0.2)",
                    }}
                  >
                    Locked
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
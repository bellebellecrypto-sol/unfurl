import { motion } from "motion/react";
import { Leaf, Calendar, Camera, Flame, Lock, Droplet, Sprout, Award, Heart, Sparkles, Sun, BookOpen } from "lucide-react";

export type BadgeIcon = "leaf" | "calendar" | "camera" | "fire" | "droplet" | "sprout" | "award" | "heart" | "sparkles" | "sun" | "book";

export interface Badge {
  id: string;
  name: string;
  icon: BadgeIcon;
  earned: boolean;
  hint?: string;
  tintColor?: string;
}

interface BadgeGridProps {
  badges: Badge[];
  columns?: 4;
}

const iconMap = {
  leaf: Leaf,
  calendar: Calendar,
  camera: Camera,
  fire: Flame,
  droplet: Droplet,
  sprout: Sprout,
  award: Award,
  heart: Heart,
  sparkles: Sparkles,
  sun: Sun,
  book: BookOpen,
};

/**
 * BadgeGrid - A 4-column achievement badge display for profiles
 * 
 * Design specs:
 * - 4-column grid on mobile
 * - Square tiles with rounded corners
 * - Earned: Icon on tinted background + name below
 * - Locked: Lock icon + hint text + muted background
 * - Deep plum and cream palette
 * 
 * Usage:
 * ```tsx
 * <BadgeGrid badges={[
 *   { id: "1", name: "Green Thumb", icon: "leaf", earned: true },
 *   { id: "2", name: "Streak", icon: "fire", earned: false, hint: "Tend 30 days in a row" }
 * ]} />
 * ```
 */
export function BadgeGrid({ badges, columns = 4 }: BadgeGridProps) {
  return (
    <div
      className="grid gap-3"
      style={{
        gridTemplateColumns: `repeat(${columns}, 1fr)`,
      }}
    >
      {badges.map((badge) => (
        <BadgeTile key={badge.id} badge={badge} />
      ))}
    </div>
  );
}

function BadgeTile({ badge }: { badge: Badge }) {
  const Icon = iconMap[badge.icon];
  
  // Default tint colors based on icon type
  const defaultTints: Record<BadgeIcon, { bg: string; icon: string }> = {
    leaf: { bg: "rgba(186,215,151,0.20)", icon: "#5C8542" },
    calendar: { bg: "rgba(79,12,40,0.12)", icon: "#4F0C28" },
    camera: { bg: "rgba(186,215,151,0.15)", icon: "#5C8542" },
    fire: { bg: "rgba(233,110,68,0.15)", icon: "#E96E44" },
    droplet: { bg: "rgba(125,157,199,0.15)", icon: "#7D9DC7" },
    sprout: { bg: "rgba(186,215,151,0.25)", icon: "#5C8542" },
    award: { bg: "rgba(79,12,40,0.15)", icon: "#4F0C28" },
    heart: { bg: "rgba(233,110,68,0.12)", icon: "#E96E44" },
    sparkles: { bg: "rgba(186,215,151,0.18)", icon: "#BAD797" },
    sun: { bg: "rgba(233,110,68,0.12)", icon: "#E96E44" },
    book: { bg: "rgba(79,12,40,0.10)", icon: "#4F0C28" },
  };

  const tint = defaultTints[badge.icon];

  if (badge.earned) {
    return (
      <motion.div
        className="flex flex-col items-center"
        whileTap={{ scale: 0.92 }}
        transition={{ type: "spring", stiffness: 400, damping: 20 }}
      >
        {/* Badge tile */}
        <div
          className="w-full aspect-square rounded-2xl flex items-center justify-center"
          style={{
            backgroundColor: badge.tintColor || tint.bg,
          }}
        >
          <Icon
            className="w-8 h-8"
            style={{
              color: tint.icon,
              strokeWidth: 1.5,
            }}
          />
        </div>
        {/* Badge name */}
        <div
          className="mt-2 text-center"
          style={{
            fontFamily: "var(--unfurl-font-mono)",
            fontSize: "10px",
            fontWeight: 500,
            letterSpacing: "1.5px",
            textTransform: "uppercase",
            color: "rgba(42,8,24,0.65)",
            lineHeight: 1.2,
          }}
        >
          {badge.name}
        </div>
      </motion.div>
    );
  }

  // Locked badge
  return (
    <div className="flex flex-col items-center">
      {/* Locked tile */}
      <div
        className="w-full aspect-square rounded-2xl flex flex-col items-center justify-center p-2"
        style={{
          backgroundColor: "rgba(42,8,24,0.04)",
        }}
      >
        <Lock
          className="w-5 h-5 mb-1"
          style={{
            color: "rgba(42,8,24,0.25)",
            strokeWidth: 1.5,
          }}
        />
        {badge.hint && (
          <div
            className="text-center px-1"
            style={{
              fontFamily: "var(--unfurl-font-body)",
              fontSize: "10px",
              fontWeight: 400,
              lineHeight: 1.3,
              color: "rgba(42,8,24,0.35)",
            }}
          >
            {badge.hint}
          </div>
        )}
      </div>
      {/* Badge name */}
      <div
        className="mt-2 text-center"
        style={{
          fontFamily: "var(--unfurl-font-mono)",
          fontSize: "10px",
          fontWeight: 500,
          letterSpacing: "2px",
          textTransform: "uppercase",
          color: "rgba(42,8,24,0.30)",
          lineHeight: 1.2,
        }}
      >
        {badge.name}
      </div>
    </div>
  );
}
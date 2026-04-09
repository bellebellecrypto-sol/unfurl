import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Flame, Zap, Trophy, ChevronRight, X, Lock, Target, Sprout,
  Leaf, Flower2, TreePine, Droplets, Moon, Sunrise, Shield, Crown, Gem,
  Flower, Home, Sparkles, Heart, Wind, Star, Trees,
} from "lucide-react";
import { usePlants } from "./PlantStore";
import {
  getLevelForXp,
  getXpProgress,
  ACHIEVEMENTS,
  type AchievementDef,
} from "./gamification";

// ── Icon map for achievements ──
const achievementIconMap: Record<string, React.ElementType> = {
  sprout: Sprout,
  leaf: Leaf,
  flower2: Flower2,
  trees: Trees,
  target: Target,
  droplets: Droplets,
  moon: Moon,
  sunrise: Sunrise,
  flame: Flame,
  zap: Zap,
  shield: Shield,
  crown: Crown,
  gem: Gem,
  flower: Flower,
  home: Home,
  sparkles: Sparkles,
  heart: Heart,
  "tree-pine": TreePine,
  wind: Wind,
  star: Star,
  trophy: Trophy,
};

// ── Streak Badge ──
export function StreakBadge({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const { gamification } = usePlants();
  const streak = gamification.streak;
  const isActive = streak > 0;

  const sizes = {
    sm: { icon: 14, text: "13px", pad: "px-2.5 py-1", gap: "gap-1" },
    md: { icon: 16, text: "15px", pad: "px-3 py-1.5", gap: "gap-1.5" },
    lg: { icon: 20, text: "18px", pad: "px-4 py-2", gap: "gap-2" },
  };
  const s = sizes[size];

  return (
    <div
      className={`inline-flex items-center ${s.gap} rounded-full ${s.pad}`}
      style={{
        backgroundColor: isActive ? "rgba(79,12,40,0.10)" : "rgba(42,8,24,0.05)",
      }}
    >
      <Flame
        style={{
          width: s.icon,
          height: s.icon,
          color: isActive ? "#4F0C28" : "rgba(42,8,24,0.2)",
        }}
        strokeWidth={2}
      />
      <span
        style={{
          fontFamily: "var(--unfurl-font-display)",
          fontSize: s.text,
          fontWeight: 600,
          color: isActive ? "#2A0818" : "rgba(42,8,24,0.3)",
          lineHeight: 1,
        }}
      >
        {streak}
      </span>
    </div>
  );
}

// ── Progress Ring (SVG) ──
export function ProgressRing({
  progress,
  size = 60,
  strokeWidth = 5,
  color = "#4F0C28",
  bgColor = "rgba(42,8,24,0.06)",
  children,
}: {
  progress: number;
  size?: number;
  strokeWidth?: number;
  color?: string;
  bgColor?: string;
  children?: React.ReactNode;
}) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (Math.min(progress, 100) / 100) * circumference;

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="rotate-[-90deg]">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={bgColor}
          strokeWidth={strokeWidth}
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
        />
      </svg>
      {children && (
        <div className="absolute inset-0 flex items-center justify-center">
          {children}
        </div>
      )}
    </div>
  );
}

// ── XP Level Bar ──
export function XPLevelBar() {
  const { gamification } = usePlants();
  const level = getLevelForXp(gamification.xp);
  const { current, needed, percent } = getXpProgress(gamification.xp);

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-1.5">
        <div className="flex items-center gap-1.5">
          <Zap className="w-3.5 h-3.5" strokeWidth={2} style={{ color: "#4F0C28" }} />
          <span
            style={{
              fontFamily: "var(--unfurl-font-mono)",
              fontSize: "10px",
              fontWeight: 500,
              letterSpacing: "1px",
              textTransform: "uppercase" as const,
              color: "rgba(42,8,24,0.6)",
            }}
          >
            Level {level.level} · {level.name}
          </span>
        </div>
        <span
          style={{
            fontFamily: "var(--unfurl-font-mono)",
            fontSize: "10px",
            color: "rgba(42,8,24,0.55)",
          }}
        >
          {gamification.xp} GP
        </span>
      </div>
      <div
        className="w-full h-2 rounded-full overflow-hidden"
        style={{ backgroundColor: "rgba(42,8,24,0.06)" }}
      >
        <motion.div
          className="h-full rounded-full"
          style={{ backgroundColor: "#4F0C28" }}
          initial={{ width: 0 }}
          animate={{ width: `${percent}%` }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        />
      </div>
      {level.maxXp !== Infinity && (
        <p
          className="mt-1 text-right"
          style={{
            fontFamily: "var(--unfurl-font-mono)",
            fontSize: "10px",
            color: "rgba(42,8,24,0.55)",
          }}
        >
          {current}/{needed} to next level
        </p>
      )}
    </div>
  );
}

// ── Weekly Goal Widget ──
export function WeeklyGoalWidget() {
  const { gamification } = usePlants();
  const { weeklyGoal, weeklyTends } = gamification;
  const progress = Math.min((weeklyTends / weeklyGoal) * 100, 100);
  const isComplete = weeklyTends >= weeklyGoal;

  return (
    <div className="flex items-center gap-3">
      <ProgressRing
        progress={progress}
        size={52}
        strokeWidth={4}
        color={isComplete ? "#BAD797" : "#4F0C28"}
      >
        <span
          style={{
            fontFamily: "var(--unfurl-font-display)",
            fontSize: "16px",
            fontWeight: 600,
            color: isComplete ? "#5C3A2E" : "var(--unfurl-dark)",
            lineHeight: 1,
          }}
        >
          {weeklyTends}
        </span>
      </ProgressRing>
      <div>
        <p
          style={{
            fontFamily: "var(--unfurl-font-mono)",
            fontSize: "10px",
            fontWeight: 500,
            letterSpacing: "1px",
            textTransform: "uppercase" as const,
            color: "rgba(42,8,24,0.6)",
          }}
        >
          Weekly Goal
        </p>
        <p
          style={{
            fontFamily: "var(--unfurl-font-body)",
            fontSize: "13px",
            color: isComplete ? "#5C3A2E" : "rgba(42,8,24,0.55)",
            fontWeight: 500,
          }}
        >
          {isComplete
            ? "Goal complete!"
            : `${weeklyTends} of ${weeklyGoal} tends`}
        </p>
      </div>
    </div>
  );
}

// ── Activity Heatmap ──
export function ActivityHeatmap() {
  const { gamification } = usePlants();
  const activeDays = new Set(gamification.activeDays);

  // Generate last 12 weeks (84 days)
  const today = new Date();
  const days: { date: string; dayOfWeek: number; isActive: boolean }[] = [];
  for (let i = 83; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const key = d.toISOString().slice(0, 10);
    days.push({
      date: key,
      dayOfWeek: d.getDay(),
      isActive: activeDays.has(key),
    });
  }

  // Group into weeks (columns)
  const weeks: typeof days[] = [];
  let currentWeek: typeof days = [];
  days.forEach((day) => {
    if (day.dayOfWeek === 0 && currentWeek.length > 0) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
    currentWeek.push(day);
  });
  if (currentWeek.length > 0) weeks.push(currentWeek);

  const dayLabels = ["", "M", "", "W", "", "F", ""];

  return (
    <div>
      <div className="flex items-center gap-2 mb-3">
        <Target className="w-4 h-4" strokeWidth={1.5} style={{ color: "#4F0C28" }} />
        <span
          style={{
            fontFamily: "var(--unfurl-font-mono)",
            fontSize: "10px",
            fontWeight: 500,
            letterSpacing: "2px",
            textTransform: "uppercase" as const,
            color: "rgba(42,8,24,0.6)",
          }}
        >
          Activity
        </span>
        <span
          style={{
            fontFamily: "var(--unfurl-font-mono)",
            fontSize: "10px",
            color: "rgba(42,8,24,0.55)",
          }}
        >
          Last 12 weeks
        </span>
      </div>
      <div className="flex gap-0.5">
        {/* Day labels */}
        <div className="flex flex-col gap-0.5 mr-1 pt-0">
          {dayLabels.map((label, i) => (
            <div
              key={i}
              className="flex items-center justify-end"
              style={{
                width: 12,
                height: 10,
                fontFamily: "var(--unfurl-font-mono)",
                fontSize: "10px",
                color: "rgba(42,8,24,0.55)",
              }}
            >
              {label}
            </div>
          ))}
        </div>
        {/* Weeks */}
        {weeks.map((week, wi) => (
          <div key={wi} className="flex flex-col gap-0.5">
            {/* Pad first week if it doesn't start on Sunday */}
            {wi === 0 &&
              Array.from({ length: week[0]?.dayOfWeek || 0 }).map((_, pi) => (
                <div key={`pad-${pi}`} style={{ width: 10, height: 10 }} />
              ))}
            {week.map((day) => (
              <div
                key={day.date}
                className="rounded-sm"
                title={`${day.date}${day.isActive ? " \u2014 active" : ""}`}
                style={{
                  width: 10,
                  height: 10,
                  backgroundColor: day.isActive
                    ? "#4F0C28"
                    : "rgba(42,8,24,0.05)",
                }}
              />
            ))}
          </div>
        ))}
      </div>
      <div className="flex items-center gap-1.5 mt-2 justify-end">
        <span style={{ fontFamily: "var(--unfurl-font-mono)", fontSize: "10px", color: "rgba(42,8,24,0.55)" }}>
          Less
        </span>
        <div className="rounded-sm" style={{ width: 8, height: 8, backgroundColor: "rgba(42,8,24,0.05)" }} />
        <div className="rounded-sm" style={{ width: 8, height: 8, backgroundColor: "rgba(79,12,40,0.3)" }} />
        <div className="rounded-sm" style={{ width: 8, height: 8, backgroundColor: "#4F0C28" }} />
        <span style={{ fontFamily: "var(--unfurl-font-mono)", fontSize: "10px", color: "rgba(42,8,24,0.55)" }}>
          More
        </span>
      </div>
    </div>
  );
}

// ── Achievement Card ──
export function AchievementCard({
  achievement,
  unlocked,
  delay = 0,
}: {
  achievement: AchievementDef;
  unlocked: boolean;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.25 }}
      className="rounded-2xl p-3 flex items-center gap-3"
      style={{
        backgroundColor: unlocked ? "#F2EEE8" : "rgba(42,8,24,0.02)",
        border: unlocked ? "1px solid rgba(0,0,0,0.06)" : "1px solid rgba(42,8,24,0.05)",
        opacity: unlocked ? 1 : 0.5,
      }}
    >
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
        style={{
          backgroundColor: unlocked ? "rgba(79,12,40,0.10)" : "rgba(42,8,24,0.04)",
        }}
      >
        {unlocked ? (() => {
          const IconComp = achievementIconMap[achievement.icon];
          return IconComp ? (
            <IconComp className="w-5 h-5" strokeWidth={1.5} style={{ color: "#4F0C28" }} />
          ) : (
            <Sprout className="w-5 h-5" strokeWidth={1.5} style={{ color: "#4F0C28" }} />
          );
        })() : (
          <Lock className="w-4 h-4" strokeWidth={1.5} style={{ color: "rgba(42,8,24,0.15)" }} />
        )}
      </div>
      <div className="flex-1 min-w-0">
        <p
          style={{
            fontFamily: "var(--unfurl-font-body)",
            fontSize: "13px",
            fontWeight: 600,
            color: unlocked ? "#2A0818" : "rgba(42,8,24,0.55)",
          }}
        >
          {achievement.title}
        </p>
        <p
          style={{
            fontFamily: "var(--unfurl-font-body)",
            fontSize: "11px",
            color: "rgba(42,8,24,0.6)",
            lineHeight: 1.3,
          }}
        >
          {achievement.description}
        </p>
      </div>
    </motion.div>
  );
}

// ── Achievement Grid (for Me screen) ──
export function AchievementGrid({ maxShow }: { maxShow?: number }) {
  const { gamification } = usePlants();
  const unlocked = new Set(gamification.unlockedAchievements);

  const sorted = [...ACHIEVEMENTS].sort((a, b) => {
    const aU = unlocked.has(a.id) ? 0 : 1;
    const bU = unlocked.has(b.id) ? 0 : 1;
    return aU - bU;
  });

  const shown = maxShow ? sorted.slice(0, maxShow) : sorted;
  const unlockedCount = gamification.unlockedAchievements.length;

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Trophy className="w-4 h-4" strokeWidth={1.5} style={{ color: "#4F0C28" }} />
          <span
            style={{
              fontFamily: "var(--unfurl-font-mono)",
              fontSize: "10px",
              fontWeight: 500,
              letterSpacing: "2px",
              textTransform: "uppercase" as const,
              color: "rgba(42,8,24,0.6)",
            }}
          >
            Achievements
          </span>
          <span
            className="rounded-full px-2 py-0.5"
            style={{
              backgroundColor: "rgba(79,12,40,0.10)",
              fontFamily: "var(--unfurl-font-mono)",
              fontSize: "10px",
              fontWeight: 500,
              color: "#2A0818",
            }}
          >
            {unlockedCount}/{ACHIEVEMENTS.length}
          </span>
        </div>
      </div>
      <div className="space-y-1.5">
        {shown.map((ach, i) => (
          <AchievementCard
            key={ach.id}
            achievement={ach}
            unlocked={unlocked.has(ach.id)}
            delay={0.05 * i}
          />
        ))}
      </div>
    </div>
  );
}

// ── Level Up Celebration Overlay ──
export function LevelUpCelebration() {
  const { pendingLevelUp, pendingAchievements, lastXpGained, dispatch } = usePlants();
  const show = pendingLevelUp != null || pendingAchievements.length > 0;

  const achievementDefs = pendingAchievements
    .map((id) => ACHIEVEMENTS.find((a) => a.id === id))
    .filter(Boolean) as AchievementDef[];

  if (!show) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center"
        style={{ backgroundColor: "rgba(42,8,24,0.5)" }}
        onClick={() => dispatch({ type: "DISMISS_LEVEL_UP" })}
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          transition={{ type: "spring", damping: 20, stiffness: 300 }}
          onClick={(e) => e.stopPropagation()}
          className="w-[340px] p-6 mx-4"
          style={{
            borderRadius: "16px",
            backgroundColor: "#F2EEE8",
            boxShadow: "0 20px 60px rgba(42,8,24,0.3)",
          }}
        >
          {/* Level up */}
          {pendingLevelUp && (
            <div className="text-center mb-4">
              <motion.div
                initial={{ scale: 0, rotate: -20 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.2, type: "spring", damping: 12 }}
                className="w-20 h-20 flex items-center justify-center mx-auto mb-4"
                style={{ borderRadius: "16px", backgroundColor: "rgba(79,12,40,0.12)" }}
              >
                <Zap className="w-10 h-10" strokeWidth={1.5} style={{ color: "#4F0C28" }} />
              </motion.div>
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                style={{
                  fontFamily: "var(--unfurl-font-mono)",
                  fontSize: "10px",
                  fontWeight: 500,
                  letterSpacing: "2px",
                  textTransform: "uppercase" as const,
                  color: "rgba(42,8,24,0.6)",
                }}
              >
                Level Up!
              </motion.p>
              {/* Display font for level title */}
              <motion.h2
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                style={{
                  fontFamily: "var(--unfurl-font-display)",
                  fontSize: "28px",
                  fontWeight: 600,
                  color: "#2A0818",
                  lineHeight: 1.1,
                  marginTop: "8px",
                }}
              >
                {pendingLevelUp.newName}
              </motion.h2>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-2"
                style={{
                  fontFamily: "var(--unfurl-font-body)",
                  fontSize: "14px",
                  color: "rgba(42,8,24,0.6)",
                }}
              >
                You reached level {pendingLevelUp.newLevel}
              </motion.p>
            </div>
          )}

          {/* XP gained */}
          {lastXpGained > 0 && !pendingLevelUp && (
            <div className="text-center mb-4">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.1, type: "spring" }}
                className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-3"
                style={{ backgroundColor: "rgba(79,12,40,0.08)" }}
              >
                <Sprout className="w-7 h-7" strokeWidth={1.5} style={{ color: "#4F0C28" }} />
              </motion.div>
            </div>
          )}

          {/* Achievements unlocked */}
          {achievementDefs.length > 0 && (
            <div className={pendingLevelUp ? "mt-4 pt-4" : ""} style={pendingLevelUp ? { borderTop: "1px solid rgba(0,0,0,0.06)" } : {}}>
              <p
                className="mb-2"
                style={{
                  fontFamily: "var(--unfurl-font-mono)",
                  fontSize: "10px",
                  fontWeight: 500,
                  letterSpacing: "2px",
                  textTransform: "uppercase" as const,
                  color: "rgba(42,8,24,0.6)",
                  textAlign: "center",
                }}
              >
                {achievementDefs.length === 1 ? "Achievement Unlocked" : "Achievements Unlocked"}
              </p>
              <div className="space-y-2 mt-3">
                {achievementDefs.map((ach, i) => (
                  <motion.div
                    key={ach.id}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                    className="rounded-2xl p-3 flex items-center gap-3"
                    style={{
                      backgroundColor: "rgba(79,12,40,0.08)",
                      border: "1px solid rgba(79,12,40,0.20)",
                    }}
                  >
                    {(() => {
                      const AchIcon = achievementIconMap[ach.icon] || Sprout;
                      return (
                        <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: "rgba(79,12,40,0.15)" }}>
                          <AchIcon className="w-5 h-5" strokeWidth={1.5} style={{ color: "#4F0C28" }} />
                        </div>
                      );
                    })()}
                    <div>
                      <p
                        style={{
                          fontFamily: "var(--unfurl-font-body)",
                          fontSize: "14px",
                          fontWeight: 600,
                          color: "#2A0818",
                        }}
                      >
                        {ach.title}
                      </p>
                      <p
                        style={{
                          fontFamily: "var(--unfurl-font-body)",
                          fontSize: "12px",
                          color: "rgba(42,8,24,0.6)",
                        }}
                      >
                        {ach.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* Close */}
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            onClick={() => dispatch({ type: "DISMISS_LEVEL_UP" })}
            className="w-full mt-5 transition-transform active:scale-[0.97]"
            style={{
              borderRadius: "50px",
              padding: "10px 24px",
              backgroundColor: "#2A0818",
              color: "#F2EEE8",
              fontFamily: "var(--unfurl-font-body)",
              fontSize: "14px",
              fontWeight: 600,
            }}
          >
            Continue
          </motion.button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

// ── Streak + XP Summary Card (for Home) ──
export function StreakXPCard() {
  const { gamification } = usePlants();
  const level = getLevelForXp(gamification.xp);
  const { percent } = getXpProgress(gamification.xp);
  const streak = gamification.streak;
  const isStreakActive = streak > 0;

  return (
    <div
      className="rounded-3xl p-3.5"
      style={{
        borderRadius: "16px",
        backgroundColor: "#F2EEE8",
        border: "1px solid rgba(0,0,0,0.06)",
      }}
    >
      <div className="flex items-center justify-between">
        {/* Streak */}
        <div className="flex items-center gap-3">
          <div
            className="w-11 h-11 rounded-2xl flex items-center justify-center"
            style={{
              backgroundColor: isStreakActive
                ? "rgba(79,12,40,0.10)"
                : "rgba(42,8,24,0.04)",
            }}
          >
            <Flame
              className="w-6 h-6"
              strokeWidth={1.5}
              style={{ color: isStreakActive ? "#4F0C28" : "rgba(42,8,24,0.15)" }}
            />
          </div>
          <div>
            <p
              style={{
                fontFamily: "var(--unfurl-font-display)",
                fontSize: "22px",
                fontWeight: 600,
                color: "#2A0818",
                lineHeight: 1,
              }}
            >
              {streak} day{streak !== 1 ? "s" : ""}
            </p>
            <p
              style={{
                fontFamily: "var(--unfurl-font-mono)",
                fontSize: "10px",
                fontWeight: 500,
                letterSpacing: "1px",
                textTransform: "uppercase" as const,
                color: "rgba(42,8,24,0.6)",
                marginTop: "2px",
              }}
            >
              {isStreakActive ? "Current streak" : "No streak"}
            </p>
          </div>
        </div>

        {/* Weekly progress ring */}
        <ProgressRing
          progress={(gamification.weeklyTends / gamification.weeklyGoal) * 100}
          size={44}
          strokeWidth={3.5}
          color={gamification.weeklyTends >= gamification.weeklyGoal ? "#BAD797" : "#4F0C28"}
        >
          <span
            style={{
              fontFamily: "var(--unfurl-font-display)",
              fontSize: "13px",
              fontWeight: 600,
              color: "var(--unfurl-dark)",
              lineHeight: 1,
            }}
          >
            {gamification.weeklyTends}
          </span>
        </ProgressRing>
      </div>

      {/* XP bar */}
      <div className="mt-3">
        <div className="flex items-center justify-between mb-1">
          <div className="flex items-center gap-1">
            <Zap className="w-3 h-3" strokeWidth={2} style={{ color: "#4F0C28" }} />
            <span
              style={{
                fontFamily: "var(--unfurl-font-mono)",
                fontSize: "10px",
                fontWeight: 500,
                letterSpacing: "1px",
                textTransform: "uppercase" as const,
                color: "rgba(42,8,24,0.6)",
              }}
            >
              Lvl {level.level} · {level.name}
            </span>
          </div>
          <span
            style={{
              fontFamily: "var(--unfurl-font-mono)",
              fontSize: "10px",
              color: "rgba(42,8,24,0.55)",
            }}
          >
            {gamification.xp} GP
          </span>
        </div>
        <div
          className="w-full h-1.5 rounded-full overflow-hidden"
          style={{ backgroundColor: "rgba(42,8,24,0.05)" }}
        >
          <motion.div
            className="h-full rounded-full"
            style={{ backgroundColor: "#4F0C28" }}
            initial={{ width: 0 }}
            animate={{ width: `${percent}%` }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
          />
        </div>
      </div>
    </div>
  );
}

// ── Unfurl Moment Celebration Overlay ──
// Full-screen Plum bg, floating particles, scale-in.
// Used when an Unfurl Moment triggers.
export function UnfurlMomentCelebration({
  title,
  description,
  quote,
  onSave,
  onShare,
  onDismiss,
}: {
  title: string;
  description: string;
  quote?: string;
  onSave?: () => void;
  onShare?: () => void;
  onDismiss: () => void;
}) {
  // Generate particles
  const particles = Array.from({ length: 25 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    size: 3 + Math.random() * 2,
    color: ["#FFFFFF", "#BAD797", "#A3B4D4"][i % 3],
    delay: Math.random() * 2,
    duration: 3 + Math.random() * 3,
    drift: (Math.random() - 0.5) * 40,
  }));

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[110] flex flex-col items-center justify-center overflow-hidden"
        style={{ backgroundColor: "#4F0C28" }}
      >
        {/* Floating particles */}
        {particles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute rounded-full"
            style={{
              width: p.size,
              height: p.size,
              backgroundColor: p.color,
              left: `${p.x}%`,
              bottom: "-5%",
              opacity: 0.7,
            }}
            animate={{
              y: [0, -800],
              x: [0, p.drift],
              opacity: [0.7, 0],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: "easeOut",
            }}
          />
        ))}

        {/* Content */}
        <motion.div
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200, damping: 20 }}
          className="text-center px-8 max-w-[360px] z-10"
        >
          <h1
            style={{
              fontFamily: "var(--unfurl-font-display)",
              fontSize: "36px",
              fontWeight: 600,
              color: "#FFFFFF",
              lineHeight: 1.1,
            }}
          >
            {title}
          </h1>

          <p
            className="mt-3"
            style={{
              fontFamily: "var(--unfurl-font-body)",
              fontSize: "16px",
              fontWeight: 400,
              color: "rgba(255,255,255,0.7)",
              lineHeight: 1.6,
            }}
          >
            {description}
          </p>

          {quote && (
            <p
              className="mt-4"
              style={{
                fontFamily: "var(--unfurl-font-body)",
                fontStyle: "italic",
                fontSize: "14px",
                fontWeight: 400,
                color: "rgba(255,255,255,0.4)",
                lineHeight: 1.6,
              }}
            >
              &ldquo;{quote}&rdquo;
            </p>
          )}

          <div className="flex gap-3 mt-8 justify-center">
            {onSave && (
              <button
                onClick={onSave}
                className="transition-transform active:scale-[0.97]"
                style={{
                  borderRadius: "50px",
                  padding: "10px 24px",
                  backgroundColor: "#BAD797",
                  color: "#2A0818",
                  fontFamily: "var(--unfurl-font-body)",
                  fontSize: "14px",
                  fontWeight: 600,
                }}
              >
                Save to Collection
              </button>
            )}
            {onShare && (
              <button
                onClick={onShare}
                className="transition-transform active:scale-[0.97]"
                style={{
                  borderRadius: "50px",
                  padding: "10px 24px",
                  border: "1px solid rgba(255,255,255,0.4)",
                  backgroundColor: "transparent",
                  color: "#FFFFFF",
                  fontFamily: "var(--unfurl-font-body)",
                  fontSize: "14px",
                  fontWeight: 600,
                }}
              >
                Share
              </button>
            )}
          </div>

          <button
            onClick={onDismiss}
            className="mt-5"
            style={{
              fontFamily: "var(--unfurl-font-body)",
              fontSize: "13px",
              fontWeight: 400,
              color: "rgba(255,255,255,0.3)",
              padding: "8px",
            }}
          >
            Dismiss
          </button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
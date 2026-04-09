import React from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { ArrowLeft, Flame, Zap, Trophy, Target, Calendar, Droplets, Eye, CloudFog, RotateCcw, Scissors, Sparkles } from "lucide-react";
import { usePlants } from "./PlantStore";
import { getLevelForXp, getXpProgress, LEVELS } from "./gamification";
import {
  StreakBadge,
  ProgressRing,
  XPLevelBar,
  WeeklyGoalWidget,
  ActivityHeatmap,
  AchievementGrid,
} from "./GamificationWidgets";

export function StatsScreen() {
  const navigate = useNavigate();
  const { gamification, tendLog } = usePlants();
  const level = getLevelForXp(gamification.xp);
  const activeDaysCount = gamification.activeDays.length;
  const totalActions = Object.values(gamification.actionCounts).reduce((a, b) => a + b, 0);

  // Action breakdown
  const actionBreakdown = [
    { action: "Water", icon: Droplets, count: gamification.actionCounts["Water"] || 0 },
    { action: "Observe", icon: Eye, count: gamification.actionCounts["Observe"] || 0 },
    { action: "Mist", icon: CloudFog, count: gamification.actionCounts["Mist"] || 0 },
    { action: "Rotate", icon: RotateCcw, count: gamification.actionCounts["Rotate"] || 0 },
    { action: "Trim", icon: Scissors, count: gamification.actionCounts["Trim"] || 0 },
    { action: "Dust", icon: Sparkles, count: gamification.actionCounts["Dust"] || 0 },
  ].sort((a, b) => b.count - a.count);

  const maxActionCount = Math.max(...actionBreakdown.map((a) => a.count), 1);

  return (
    <div
      className="min-h-screen max-w-md mx-auto pb-10"
      style={{ backgroundColor: "var(--unfurl-surface)" }}
    >
      {/* Header */}
      <div className="px-5 pt-14 pb-2 flex items-center gap-3">
        <button
          onClick={() => navigate(-1)}
          className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
          style={{ backgroundColor: "rgba(42,8,24,0.06)" }}
        >
          <ArrowLeft className="w-5 h-5" strokeWidth={1.5} style={{ color: "#2A0818" }} />
        </button>
        <motion.h1
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            fontFamily: "var(--unfurl-font-display)",
            fontSize: "28px",
            fontWeight: 600,
            color: "var(--unfurl-dark)",
            lineHeight: 1.05,
          }}
        >
          Stats
        </motion.h1>
      </div>

      {/* Streak + Level hero */}
      <div className="px-5 mt-5">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-3xl p-5"
          style={{
            backgroundColor: "#2A0818",
          }}
        >
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <Flame className="w-7 h-7" strokeWidth={1.5} style={{ color: "#B8FF4A" }} />
                <span
                  style={{
                    fontFamily: "var(--unfurl-font-display)",
                    fontSize: "36px",
                    fontWeight: 600,
                    color: "#FFFFFF",
                    lineHeight: 1,
                  }}
                >
                  {gamification.streak}
                </span>
              </div>
              <p
                className="mt-1"
                style={{
                  fontFamily: "var(--unfurl-font-mono)",
                  fontSize: "10px",
                  fontWeight: 400,
                  letterSpacing: "1.5px",
                  textTransform: "uppercase" as const,
                  color: "rgba(255,255,255,0.5)",
                }}
              >
                Day streak
              </p>
            </div>
            <div className="text-right">
              <p
                style={{
                  fontFamily: "var(--unfurl-font-display)",
                  fontSize: "28px",
                  fontWeight: 600,
                  color: "#B8FF4A",
                  lineHeight: 1,
                }}
              >
                {gamification.longestStreak}
              </p>
              <p
                className="mt-1"
                style={{
                  fontFamily: "var(--unfurl-font-mono)",
                  fontSize: "10px",
                  fontWeight: 400,
                  letterSpacing: "1.5px",
                  textTransform: "uppercase" as const,
                  color: "rgba(255,255,255,0.5)",
                }}
              >
                Best streak
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Quick stats grid */}
      <div className="px-5 mt-5">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="grid grid-cols-3 gap-2"
        >
          {[
            { value: gamification.xp, label: "Growth pts", icon: Zap },
            { value: `Lvl ${level.level}`, label: level.name, icon: Trophy },
            { value: activeDaysCount, label: "Active days", icon: Calendar },
          ].map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="rounded-3xl p-3.5 text-center"
                style={{
                  backgroundColor: "var(--unfurl-surface)",
                  border: "1px solid var(--unfurl-neutral)",
                }}
              >
                <Icon
                  className="w-4 h-4 mx-auto mb-1.5"
                  strokeWidth={1.5}
                  style={{ color: "rgba(79,12,40,0.4)" }}
                />
                <p
                  style={{
                    fontFamily: "var(--unfurl-font-display)",
                    fontSize: "22px",
                    fontWeight: 600,
                    color: "var(--unfurl-dark)",
                    lineHeight: 1,
                  }}
                >
                  {stat.value}
                </p>
                <p
                  className="mt-1"
                  style={{
                    fontFamily: "var(--unfurl-font-mono)",
                    fontSize: "10px",
                    fontWeight: 500,
                    letterSpacing: "1px",
                    textTransform: "uppercase" as const,
                    color: "rgba(42,8,24,0.6)",
                  }}
                >
                  {stat.label}
                </p>
              </div>
            );
          })}
        </motion.div>
      </div>

      {/* XP Level Bar */}
      <div className="px-5 mt-6">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-3xl p-4"
          style={{
            backgroundColor: "var(--unfurl-surface)",
            border: "1px solid var(--unfurl-neutral)",
          }}
        >
          <XPLevelBar />
        </motion.div>
      </div>

      {/* Weekly Goal */}
      <div className="px-5 mt-6">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="rounded-3xl p-4"
          style={{
            backgroundColor: "var(--unfurl-surface)",
            border: "1px solid var(--unfurl-neutral)",
          }}
        >
          <WeeklyGoalWidget />
        </motion.div>
      </div>

      {/* Activity Heatmap */}
      <div className="px-5 mt-8">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <ActivityHeatmap />
        </motion.div>
      </div>

      {/* Action breakdown */}
      <div className="px-5 mt-8">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
        >
          <p
            className="mb-3"
            style={{
              fontFamily: "var(--unfurl-font-mono)",
              fontSize: "11px",
              fontWeight: 500,
              letterSpacing: "1.5px",
              textTransform: "uppercase" as const,
              color: "rgba(42,8,24,0.6)",
            }}
          >
            Action Breakdown
          </p>
          <div className="space-y-2.5">
            {actionBreakdown.map((item, i) => (
              <div key={item.action} className="flex items-center gap-3">
                <item.icon className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} style={{ color: "#4F0C28", opacity: 0.55 }} />
                <span
                  className="w-16"
                  style={{
                    fontFamily: "var(--unfurl-font-body)",
                    fontSize: "13px",
                    fontWeight: 500,
                    color: "var(--unfurl-dark)",
                  }}
                >
                  {item.action}
                </span>
                <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ backgroundColor: "rgba(42,8,24,0.05)" }}>
                  <motion.div
                    className="h-full rounded-full"
                    style={{ backgroundColor: "#4F0C28" }}
                    initial={{ width: 0 }}
                    animate={{ width: `${(item.count / maxActionCount) * 100}%` }}
                    transition={{ duration: 0.6, delay: 0.4 + i * 0.05 }}
                  />
                </div>
                <span
                  className="w-6 text-right"
                  style={{
                    fontFamily: "var(--unfurl-font-mono)",
                    fontSize: "11px",
                    fontWeight: 500,
                    color: "rgba(42,8,24,0.6)",
                  }}
                >
                  {item.count}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Achievements */}
      <div className="px-5 mt-8 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <AchievementGrid />
        </motion.div>
      </div>
    </div>
  );
}
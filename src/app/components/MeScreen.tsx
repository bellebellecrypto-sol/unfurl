import React from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import {
  Leaf,
  Calendar,
  Sparkles,
  Flame,
  Zap,
  Bell,
  Moon,
  Camera,
  HelpCircle,
  ChevronRight,
  LogOut,
  BarChart3,
  Share,
} from "lucide-react";
import { BottomTabs } from "./BottomTabs";
import { usePlants } from "./PlantStore";
import { getLevelForXp, getXpProgress } from "./gamification";
import { clearUser, getStoredUser } from "./authStore";
import {
  ProgressRing,
  XPLevelBar,
  WeeklyGoalWidget,
  ActivityHeatmap,
  AchievementGrid,
  LevelUpCelebration,
} from "./GamificationWidgets";

const settingsItems = [
  { icon: Bell, title: "Notifications", subtitle: "Reminders & alerts" },
  { icon: Moon, title: "Appearance", subtitle: "Light, dark, or auto" },
  { icon: Camera, title: "Photo reminders", subtitle: "Monthly photo schedule" },
  { icon: HelpCircle, title: "Help & feedback", subtitle: "Get in touch" },
];

export function MeScreen() {
  const navigate = useNavigate();
  const { plants, tendLog, moments, gamification } = usePlants();
  const level = getLevelForXp(gamification.xp);
  const { current, needed, percent } = getXpProgress(gamification.xp);
  const user = getStoredUser();
  const displayName = user?.name || "Belle Green";
  const displayEmail = user?.email || "belle.green@gmail.com";
  const initial = displayName.charAt(0).toUpperCase();

  // Rescue count — plants that went from wilting/parched to settled/glowing
  const rescueCount = Math.min(tendLog.filter((e) => e.action === "Water").length, 3);

  const stats = [
    { icon: Flame, value: gamification.streak, label: "Streak", color: "#A3B4D4" },
    { icon: Calendar, value: tendLog.length, label: "Tends", color: "#5C3A2E" },
    { icon: Leaf, value: rescueCount, label: "Saved", color: "#BAD797" },
    { icon: Sparkles, value: moments.length, label: "Moments", color: "#4F0C28" },
  ];

  return (
    <div
      className="min-h-screen max-w-[440px] mx-auto"
      style={{
        backgroundColor: "#F2EEE8",
        paddingTop: "54px",
        paddingBottom: "120px",
      }}
    >
      {/* ─── Plant Parent Passport Header ─── */}
      <div className="px-5 pb-2">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={{
            fontFamily: "var(--unfurl-font-mono)",
            fontSize: "10px",
            fontWeight: 500,
            letterSpacing: "2px",
            textTransform: "uppercase" as const,
            color: "rgba(42,8,24,0.6)",
          }}
        >
          Plant Parent Passport
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          style={{
            fontFamily: "var(--unfurl-font-display)",
            fontSize: "28px",
            fontWeight: 600,
            color: "#4F0C28",
            lineHeight: 1.1,
            marginTop: "4px",
          }}
        >
          {level.name}
        </motion.h1>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="flex items-center gap-2 mt-1"
        >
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
            {getStoredUser()?.name || "Plant Parent"}
          </span>
          <span style={{ color: "rgba(42,8,24,0.15)", fontSize: "10px" }}>•</span>
          <span
            style={{
              fontFamily: "var(--unfurl-font-mono)",
              fontSize: "10px",
              fontWeight: 500,
              letterSpacing: "1px",
              color: "rgba(42,8,24,0.55)",
            }}
          >
            Lvl {level.level}
          </span>
          <span style={{ color: "rgba(42,8,24,0.15)", fontSize: "10px" }}>•</span>
          <span
            style={{
              fontFamily: "var(--unfurl-font-mono)",
              fontSize: "10px",
              fontWeight: 500,
              letterSpacing: "1px",
              color: "rgba(42,8,24,0.55)",
            }}
          >
            {gamification.xp}/{level.maxXp} GP
          </span>
        </motion.div>

        {/* XP progress bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.12 }}
          className="mt-3"
        >
          <div className="h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: "rgba(42,8,24,0.06)" }}>
            <motion.div
              className="h-full rounded-full"
              style={{ backgroundColor: "#4F0C28" }}
              initial={{ width: 0 }}
              animate={{ width: `${percent}%` }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            />
          </div>
          <div className="flex justify-between mt-1">
            <span style={{
              fontFamily: "var(--unfurl-font-mono)",
              fontSize: "10px",
              fontWeight: 500,
              letterSpacing: "1px",
              color: "rgba(42,8,24,0.55)",
            }}>
              {current} / {needed === 1 ? "MAX" : needed} XP
            </span>
            {level.maxXp !== Infinity && (
              <span style={{
                fontFamily: "var(--unfurl-font-mono)",
                fontSize: "10px",
                fontWeight: 500,
                letterSpacing: "1px",
                color: "rgba(42,8,24,0.55)",
              }}>
                Next: Level {level.level + 1}
              </span>
            )}
          </div>
        </motion.div>
      </div>

      {/* ─── Profile card ─── */}
      <div className="px-5 mt-5">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="p-3.5"
          style={{
            borderRadius: "16px",
            backgroundColor: "#F2EEE8",
            border: "1px solid rgba(0,0,0,0.06)",
          }}
        >
          <div className="flex items-center gap-4">
            <div className="relative">
              <ProgressRing progress={percent} size={60} strokeWidth={3} color="#4F0C28">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: "rgba(79,12,40,0.10)" }}
                >
                  <span
                    style={{
                      fontFamily: "var(--unfurl-font-display)",
                      fontSize: "20px",
                      fontWeight: 600,
                      color: "#4F0C28",
                    }}
                  >
                    {initial}
                  </span>
                </div>
              </ProgressRing>
            </div>
            <div className="flex-1 min-w-0">
              <p
                style={{
                  fontFamily: "var(--unfurl-font-display)",
                  fontSize: "18px",
                  fontWeight: 600,
                  color: "#2A0818",
                }}
              >
                {displayName}
              </p>
              <div className="flex items-center gap-1.5 mt-0.5">
                <Zap className="w-3 h-3" strokeWidth={2} style={{ color: "#4F0C28" }} />
                <span
                  style={{
                    fontFamily: "var(--unfurl-font-mono)",
                    fontSize: "10px",
                    fontWeight: 500,
                    letterSpacing: "2px",
                    textTransform: "uppercase",
                    color: "rgba(42,8,24,0.6)",
                  }}
                >
                  Level {level.level} · {level.name}
                </span>
              </div>
              <p
                className="mt-0.5"
                style={{
                  fontFamily: "var(--unfurl-font-mono)",
                  fontSize: "10px",
                  color: "rgba(42,8,24,0.55)",
                  letterSpacing: "2px",
                }}
              >
                {displayEmail}
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* ─── Stats grid — 2x2 ─── */}
      <div className="px-5 mt-5">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="grid grid-cols-2 gap-2"
        >
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.18 + i * 0.04 }}
                className="p-3 flex flex-col items-center"
                style={{
                  borderRadius: "16px",
                  backgroundColor: "#F2EEE8",
                  border: "1px solid rgba(0,0,0,0.06)",
                }}
              >
                <Icon
                  className="w-4 h-4 mb-1.5"
                  strokeWidth={1.5}
                  style={{ color: stat.color }}
                />
                <p
                  style={{
                    fontFamily: "var(--unfurl-font-display)",
                    fontSize: "22px",
                    fontWeight: 600,
                    color: "#2A0818",
                    lineHeight: 1,
                  }}
                >
                  {stat.value}
                </p>
                <p
                  className="mt-0.5"
                  style={{
                    fontFamily: "var(--unfurl-font-mono)",
                    fontSize: "10px",
                    fontWeight: 500,
                    letterSpacing: "2px",
                    textTransform: "uppercase" as const,
                    color: "rgba(42,8,24,0.6)",
                  }}
                >
                  {stat.label}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* Weekly Goal + XP */}
      <div className="px-5 mt-5">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="p-3.5"
          style={{
            borderRadius: "16px",
            backgroundColor: "#F2EEE8",
            border: "1px solid rgba(0,0,0,0.06)",
          }}
        >
          <WeeklyGoalWidget />
          <div className="mt-4 pt-3" style={{ borderTop: "1px solid rgba(0,0,0,0.06)" }}>
            <XPLevelBar />
          </div>
        </motion.div>
      </div>

      {/* Share profile card + View stats */}
      <div className="px-5 mt-4 flex gap-2">
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35 }}
          onClick={() => navigate("/stats")}
          className="flex-1 flex items-center justify-center gap-2 transition-transform active:scale-[0.97]"
          style={{
            borderRadius: "50px",
            padding: "10px 24px",
            backgroundColor: "#2A0818",
            color: "#F2EEE8",
          }}
        >
          <BarChart3 className="w-4 h-4" strokeWidth={1.5} />
          <span
            style={{
              fontFamily: "var(--unfurl-font-mono)",
              fontSize: "10px",
              fontWeight: 500,
              letterSpacing: "2px",
              textTransform: "uppercase" as const,
            }}
          >
            Stats
          </span>
        </motion.button>
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.37 }}
          className="flex-1 flex items-center justify-center gap-2 transition-transform active:scale-[0.97]"
          style={{
            borderRadius: "50px",
            padding: "10px 24px",
            border: "1px solid #2A0818",
            backgroundColor: "transparent",
            color: "#2A0818",
          }}
        >
          <Share className="w-4 h-4" strokeWidth={1.5} />
          <span
            style={{
              fontFamily: "var(--unfurl-font-mono)",
              fontSize: "10px",
              fontWeight: 500,
              letterSpacing: "2px",
              textTransform: "uppercase" as const,
            }}
          >
            Share Card
          </span>
        </motion.button>
      </div>

      {/* Activity Heatmap */}
      <div className="px-5 mt-8">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.38 }}
        >
          <ActivityHeatmap />
        </motion.div>
      </div>

      {/* Achievements preview */}
      <div className="px-5 mt-8">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.42 }}
        >
          <AchievementGrid maxShow={6} />
          <button
            onClick={() => navigate("/stats")}
            className="mt-3 w-full flex items-center justify-center gap-1 py-2 transition-transform active:scale-[0.97]"
          >
            <span
              style={{
                fontFamily: "var(--unfurl-font-mono)",
                fontSize: "10px",
                fontWeight: 500,
                letterSpacing: "2px",
                textTransform: "uppercase" as const,
                color: "rgba(79,12,40,0.6)",
              }}
            >
              View all achievements
            </span>
            <ChevronRight className="w-3.5 h-3.5" strokeWidth={1.5} style={{ color: "rgba(79,12,40,0.35)" }} />
          </button>
        </motion.div>
      </div>

      {/* Settings list */}
      <div className="px-5 mt-8">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45 }}
          className="mb-3"
          style={{
            fontFamily: "var(--unfurl-font-mono)",
            fontSize: "10px",
            fontWeight: 500,
            letterSpacing: "2px",
            textTransform: "uppercase" as const,
            color: "rgba(42,8,24,0.6)",
          }}
        >
          Settings
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.48 }}
          className="overflow-hidden"
          style={{
            borderRadius: "16px",
            backgroundColor: "#F2EEE8",
            border: "1px solid rgba(0,0,0,0.06)",
          }}
        >
          {settingsItems.map((item, i) => {
            const Icon = item.icon;
            return (
              <button
                key={item.title}
                className="flex items-center gap-3.5 w-full px-3.5 py-3.5 text-left transition-colors active:bg-[rgba(42,8,24,0.03)]"
                style={{
                  borderBottom:
                    i < settingsItems.length - 1
                      ? "1px solid rgba(0,0,0,0.06)"
                      : "none",
                }}
              >
                <div
                  className="w-9 h-9 flex items-center justify-center shrink-0"
                  style={{
                    borderRadius: "12px",
                    backgroundColor: "rgba(79,12,40,0.06)",
                  }}
                >
                  <Icon
                    className="w-4.5 h-4.5"
                    strokeWidth={1.5}
                    style={{ color: "#4F0C28" }}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p
                    style={{
                      fontFamily: "var(--unfurl-font-body)",
                      fontSize: "14px",
                      fontWeight: 600,
                      color: "#2A0818",
                    }}
                  >
                    {item.title}
                  </p>
                  <p
                    style={{
                      fontFamily: "var(--unfurl-font-body)",
                      fontSize: "12px",
                      color: "rgba(42,8,24,0.4)",
                    }}
                  >
                    {item.subtitle}
                  </p>
                </div>
                <ChevronRight
                  className="w-4 h-4 shrink-0"
                  strokeWidth={1.5}
                  style={{ color: "rgba(42,8,24,0.15)" }}
                />
              </button>
            );
          })}
        </motion.div>
      </div>

      {/* Sign out — Secondary button */}
      <div className="px-5 mt-6">
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="flex items-center gap-2 w-full justify-center transition-colors active:bg-[rgba(42,8,24,0.03)]"
          style={{
            borderRadius: "50px",
            padding: "10px 24px",
            border: "1px solid #2A0818",
            backgroundColor: "transparent",
          }}
          onClick={() => {
            clearUser();
            navigate("/");
          }}
        >
          <LogOut className="w-4 h-4" strokeWidth={1.5} style={{ color: "rgba(42,8,24,0.35)" }} />
          <span
            style={{
              fontFamily: "var(--unfurl-font-body)",
              fontSize: "14px",
              fontWeight: 600,
              color: "#2A0818",
            }}
          >
            Sign out
          </span>
        </motion.button>
      </div>

      {/* App branding — display font for wordmark */}
      <div className="mt-10 mb-8 text-center">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.55 }}
          style={{
            fontFamily: "var(--unfurl-font-display)",
            fontSize: "28px",
            fontWeight: 500,
            color: "rgba(79,12,40,0.25)",
          }}
        >
          unfurl
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.58 }}
          style={{
            fontFamily: "var(--unfurl-font-body)",
            fontStyle: "italic",
            fontSize: "13px",
            fontWeight: 400,
            color: "rgba(42,8,24,0.25)",
            marginTop: "4px",
          }}
        >
          Tend daily. Watch it unfurl.
        </motion.p>
      </div>

      <BottomTabs />
      <LevelUpCelebration />
    </div>
  );
}
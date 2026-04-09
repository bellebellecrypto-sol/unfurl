import React, { useMemo } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { 
  ArrowLeft, 
  Droplets, 
  Sprout,
  AlertCircle,
  CheckCircle2,
  Clock
} from "lucide-react";
import { usePlants } from "./PlantStore";
import type { PlantEntry } from "./plantData";
import { PlantIcon } from "./PlantIcon";

// Calculate days since an action based on date string
function daysSince(dateStr: string): number {
  if (!dateStr || dateStr === "Just now") return 0;

  // Try to parse the date - handle both "MMM DD, YYYY" and "MMM DD" formats
  let date: Date;
  if (dateStr.includes(",")) {
    // Format: "Feb 26, 2026"
    date = new Date(dateStr);
  } else {
    // Format: "Feb 26" - append current year
    const currentYear = new Date().getFullYear();
    date = new Date(dateStr + ", " + currentYear);
  }

  // Check if date is valid
  if (isNaN(date.getTime())) return 0;

  const now = new Date();
  const diffTime = Math.abs(now.getTime() - date.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
}

interface PlantNeed {
  plant: PlantEntry;
  needType: "water" | "fertilize";
  daysOverdue: number;
  urgency: "overdue" | "today" | "soon";
}

export function NeedsAttentionScreen() {
  const navigate = useNavigate();
  const { plants, tendLog } = usePlants();

  const needsAttention = useMemo(() => {
    const needs: PlantNeed[] = [];

    plants.forEach((plant) => {
      // Check watering needs
      const daysSinceWater = daysSince(plant.lastWateredDate);
      const waterFreq = plant.wateringFrequencyDays || 7;
      const waterDiff = daysSinceWater - waterFreq;

      if (waterDiff >= 0) {
        needs.push({
          plant,
          needType: "water",
          daysOverdue: waterDiff,
          urgency: waterDiff >= 2 ? "overdue" : waterDiff === 0 ? "today" : "soon",
        });
      } else if (waterDiff >= -1) {
        needs.push({
          plant,
          needType: "water",
          daysOverdue: waterDiff,
          urgency: "soon",
        });
      }

      // Check fertilizing needs (if tracked)
      if (plant.fertilizingFrequencyDays && plant.lastFertilizedDate) {
        const daysSinceFert = daysSince(plant.lastFertilizedDate);
        const fertFreq = plant.fertilizingFrequencyDays;
        const fertDiff = daysSinceFert - fertFreq;

        if (fertDiff >= 0) {
          needs.push({
            plant,
            needType: "fertilize",
            daysOverdue: fertDiff,
            urgency: fertDiff >= 7 ? "overdue" : fertDiff === 0 ? "today" : "soon",
          });
        } else if (fertDiff >= -3) {
          needs.push({
            plant,
            needType: "fertilize",
            daysOverdue: fertDiff,
            urgency: "soon",
          });
        }
      }
    });

    // Sort by urgency (overdue first, then by days overdue)
    needs.sort((a, b) => {
      const urgencyOrder = { overdue: 0, today: 1, soon: 2 };
      if (urgencyOrder[a.urgency] !== urgencyOrder[b.urgency]) {
        return urgencyOrder[a.urgency] - urgencyOrder[b.urgency];
      }
      return b.daysOverdue - a.daysOverdue;
    });

    return needs;
  }, [plants]);

  const overdueCount = needsAttention.filter((n) => n.urgency === "overdue").length;
  const todayCount = needsAttention.filter((n) => n.urgency === "today").length;
  const soonCount = needsAttention.filter((n) => n.urgency === "soon").length;

  const urgencyConfig = {
    overdue: {
      color: "#B91C3A",
      bg: "rgba(185,28,58,0.1)",
      icon: AlertCircle,
      label: "Overdue",
    },
    today: {
      color: "#4F0C28",
      bg: "rgba(79,12,40,0.08)",
      icon: Clock,
      label: "Due Today",
    },
    soon: {
      color: "#BAD797",
      bg: "rgba(186,215,151,0.1)",
      icon: CheckCircle2,
      label: "Due Soon",
    },
  };

  return (
    <div className="min-h-screen pb-24" style={{ backgroundColor: "#F2EEE8" }}>
      {/* Header */}
      <div
        className="sticky top-0 z-10 px-4 pt-12 pb-4"
        style={{ backgroundColor: "#F2EEE8" }}
      >
        <div className="flex items-center gap-3 mb-4">
          <button
            onClick={() => navigate("/home")}
            className="w-10 h-10 rounded-full flex items-center justify-center"
            style={{ backgroundColor: "rgba(42,8,24,0.08)" }}
          >
            <ArrowLeft className="w-5 h-5" style={{ color: "#2A0818" }} strokeWidth={2} />
          </button>
          <div className="flex-1">
            <h1
              style={{
                fontFamily: "var(--unfurl-font-display)",
                fontSize: "28px",
                fontWeight: 700,
                color: "#2A0818",
              }}
            >
              Needs Attention
            </h1>
            <p
              style={{
                fontFamily: "var(--unfurl-font-mono)",
                fontSize: "10px",
                fontWeight: 500,
                letterSpacing: "1.5px",
                textTransform: "uppercase",
                color: "rgba(42,8,24,0.6)",
                marginTop: "2px",
              }}
            >
              {needsAttention.length} {needsAttention.length === 1 ? "task" : "tasks"}
            </p>
          </div>
        </div>

        {/* Summary pills */}
        {needsAttention.length > 0 && (
          <div className="flex gap-2 flex-wrap">
            {overdueCount > 0 && (
              <div
                className="px-3 py-1.5 rounded-full"
                style={{ backgroundColor: urgencyConfig.overdue.bg }}
              >
                <span
                  style={{
                    fontFamily: "var(--unfurl-font-mono)",
                    fontSize: "10px",
                    fontWeight: 600,
                    letterSpacing: "1px",
                    textTransform: "uppercase",
                    color: urgencyConfig.overdue.color,
                  }}
                >
                  {overdueCount} Overdue
                </span>
              </div>
            )}
            {todayCount > 0 && (
              <div
                className="px-3 py-1.5 rounded-full"
                style={{ backgroundColor: urgencyConfig.today.bg }}
              >
                <span
                  style={{
                    fontFamily: "var(--unfurl-font-mono)",
                    fontSize: "10px",
                    fontWeight: 600,
                    letterSpacing: "1px",
                    textTransform: "uppercase",
                    color: urgencyConfig.today.color,
                  }}
                >
                  {todayCount} Today
                </span>
              </div>
            )}
            {soonCount > 0 && (
              <div
                className="px-3 py-1.5 rounded-full"
                style={{ backgroundColor: urgencyConfig.soon.bg }}
              >
                <span
                  style={{
                    fontFamily: "var(--unfurl-font-mono)",
                    fontSize: "10px",
                    fontWeight: 600,
                    letterSpacing: "1px",
                    textTransform: "uppercase",
                    color: urgencyConfig.soon.color,
                  }}
                >
                  {soonCount} Soon
                </span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="px-4 space-y-3">
        {needsAttention.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-8 rounded-3xl text-center"
            style={{ backgroundColor: "rgba(186,215,151,0.15)" }}
          >
            <CheckCircle2
              className="w-12 h-12 mx-auto mb-3"
              style={{ color: "#BAD797" }}
              strokeWidth={1.5}
            />
            <h2
              style={{
                fontFamily: "var(--unfurl-font-sans)",
                fontSize: "20px",
                fontWeight: 700,
                color: "#2A0818",
                marginBottom: "8px",
              }}
            >
              All Caught Up!
            </h2>
            <p
              style={{
                fontFamily: "var(--unfurl-font-sans)",
                fontSize: "14px",
                lineHeight: "1.6",
                color: "rgba(42,8,24,0.7)",
              }}
            >
              Your plants are happy and healthy. Check back later for upcoming care tasks.
            </p>
          </motion.div>
        ) : (
          needsAttention.map((need, idx) => {
            const config = urgencyConfig[need.urgency];
            const Icon = config.icon;
            const ActionIcon = need.needType === "water" ? Droplets : Sprout;

            return (
              <motion.div
                key={`${need.plant.id}-${need.needType}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05, duration: 0.3 }}
                onClick={() => navigate(`/plant/${need.plant.id}`)}
                className="p-4 rounded-3xl cursor-pointer"
                style={{
                  backgroundColor: "#FFFFFF",
                  border: `1.5px solid ${config.color}30`,
                }}
              >
                <div className="flex items-center gap-3">
                  {/* Plant icon */}
                  <div className="flex-shrink-0">
                    <PlantIcon category={need.plant.categories[0]} size={48} />
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <p
                      style={{
                        fontFamily: "var(--unfurl-font-sans)",
                        fontSize: "16px",
                        fontWeight: 700,
                        color: "#2A0818",
                      }}
                    >
                      {need.plant.nickname}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <ActionIcon
                        className="w-3.5 h-3.5"
                        style={{ color: config.color }}
                        strokeWidth={2}
                      />
                      <p
                        style={{
                          fontFamily: "var(--unfurl-font-mono)",
                          fontSize: "10px",
                          fontWeight: 600,
                          letterSpacing: "1px",
                          textTransform: "uppercase",
                          color: config.color,
                        }}
                      >
                        {need.needType === "water" ? "Needs Water" : "Needs Fertilizer"}
                      </p>
                    </div>
                  </div>

                  {/* Urgency badge */}
                  <div
                    className="flex-shrink-0 px-3 py-2 rounded-2xl flex items-center gap-1.5"
                    style={{ backgroundColor: config.bg }}
                  >
                    <Icon
                      className="w-3.5 h-3.5"
                      style={{ color: config.color }}
                      strokeWidth={2}
                    />
                    <p
                      style={{
                        fontFamily: "var(--unfurl-font-mono)",
                        fontSize: "10px",
                        fontWeight: 600,
                        letterSpacing: "0.5px",
                        color: config.color,
                      }}
                    >
                      {need.daysOverdue > 0
                        ? `+${need.daysOverdue}d`
                        : need.daysOverdue === 0
                        ? "Today"
                        : `${Math.abs(need.daysOverdue)}d`}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })
        )}
      </div>
    </div>
  );
}

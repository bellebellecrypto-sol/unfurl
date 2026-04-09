import React, { useState } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { Flame } from "lucide-react";
import { InfoBanner } from "./InfoBanner";
import { PlantStatusCard } from "./PlantStatusCard";
import { AmbientCard } from "./AmbientCard";
import { BottomTabs } from "./BottomTabs";
import { type Mood } from "./plantData";

/** Lightweight plant shape for the home screen */
interface HomePlant {
  id: string;
  nickname: string;
  species: string;
  mood: Mood;
  lastTended: string;
  streak: number;
  daysOwned: number;
  imageUrl: string;
}

interface HomeScreenRedesignProps {
  plants?: HomePlant[];
  streakDays?: number;
  freezesRemaining?: number;
}

/**
 * HomeScreenRedesign - Reimagined home screen with horizontal plant cards
 *
 * Structure:
 * - Wordmark + streak pill at top
 * - Info banner (freeze notification)
 * - Horizontal scrollable plant status cards
 * - Ambient card with daily wisdom
 *
 * Features:
 * - Plants needing care appear first at full opacity
 * - Already-tended plants are dimmed
 * - Staggered entrance animations
 * - Hidden scrollbar for clean mobile feel
 */
export function HomeScreenRedesign({
  plants = [],
  streakDays = 7,
  freezesRemaining = 1,
}: HomeScreenRedesignProps) {
  const navigate = useNavigate();
  const [bannerDismissed, setBannerDismissed] = useState(false);

  // Mock plant data if none provided
  const mockPlants: HomePlant[] = plants.length
    ? plants
    : [
        {
          id: "1",
          nickname: "Fern",
          species: "Boston Fern",
          mood: "settled" as Mood,
          lastTended: new Date().toISOString(),
          streak: 7,
          daysOwned: 45,
          imageUrl: "",
        },
        {
          id: "2",
          nickname: "Monstera",
          species: "Monstera Deliciosa",
          mood: "glowing" as Mood,
          lastTended: new Date(Date.now() - 86400000).toISOString(),
          streak: 12,
          daysOwned: 120,
          imageUrl: "",
        },
        {
          id: "3",
          nickname: "Snake Plant",
          species: "Sansevieria",
          mood: "parched" as Mood,
          lastTended: new Date(Date.now() - 172800000).toISOString(),
          streak: 3,
          daysOwned: 30,
          imageUrl: "",
        },
        {
          id: "4",
          nickname: "Pothos",
          species: "Golden Pothos",
          mood: "settled" as Mood,
          lastTended: new Date().toISOString(),
          streak: 5,
          daysOwned: 60,
          imageUrl: "",
        },
      ];

  // Sort plants: untended first, then by mood urgency
  const sortedPlants = [...mockPlants].sort((a, b) => {
    const aTended = new Date(a.lastTended).toDateString() === new Date().toDateString();
    const bTended = new Date(b.lastTended).toDateString() === new Date().toDateString();

    if (aTended && !bTended) return 1;
    if (!aTended && bTended) return -1;

    const urgency: Record<string, number> = { wilting: 0, parched: 1, dormant: 2, settled: 3, glowing: 4 };
    return urgency[a.mood] - urgency[b.mood];
  });

  const ambientContent = {
    fact: "Ferns have existed for over 360 million years \u2014 older than flowering plants.",
    moment: "You've been tending for a week. Your plants are learning to trust your rhythm.",
    milestone: "7-day streak! Your consistency is building a deeper connection with your plants.",
  };

  return (
    <div
      className="min-h-screen max-w-md mx-auto pb-24"
      style={{
        backgroundColor: "var(--unfurl-surface)",
        paddingTop: "env(safe-area-inset-top, 54px)",
      }}
    >
      {/* Header: Wordmark + Streak */}
      <motion.div
        className="px-5 pt-6 pb-6 flex items-center justify-between"
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h1
          style={{
            fontFamily: "var(--unfurl-font-display)",
            fontSize: "28px",
            fontWeight: 600,
            color: "var(--unfurl-dark)",
            letterSpacing: "-0.02em",
          }}
        >
          unfurl
        </h1>

        {/* Streak pill */}
        <div
          className="px-3 py-2 rounded-full flex items-center gap-2"
          style={{
            backgroundColor: "rgba(233,110,68,0.12)",
          }}
        >
          <Flame className="w-4 h-4" style={{ color: "#E96E44", strokeWidth: 1.5 }} />
          <span
            style={{
              fontFamily: "var(--unfurl-font-mono)",
              fontSize: "12px",
              fontWeight: 600,
              color: "#E96E44",
            }}
          >
            {streakDays}
          </span>
        </div>
      </motion.div>

      {/* Info banner */}
      {!bannerDismissed && freezesRemaining > 0 && (
        <motion.div
          className="px-5 mb-6"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.35 }}
        >
          <InfoBanner
            icon="snowflake"
            message={`Your streak is safe tonight \u2014 ${freezesRemaining} freeze${
              freezesRemaining === 1 ? "" : "s"
            } remaining.`}
            onDismiss={() => setBannerDismissed(true)}
          />
        </motion.div>
      )}

      {/* Horizontal plant status cards */}
      <motion.div
        className="mb-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.4 }}
      >
        <div
          className="px-5 mb-3"
          style={{
            fontFamily: "var(--unfurl-font-mono)",
            fontSize: "10px",
            fontWeight: 500,
            letterSpacing: "2px",
            textTransform: "uppercase",
            color: "rgba(42,8,24,0.45)",
          }}
        >
          Your Plants
        </div>
        <div
          className="overflow-x-auto px-5 -mx-5 scrollbar-hide"
          style={{
            WebkitOverflowScrolling: "touch",
          }}
        >
          <div className="flex gap-4 px-5" style={{ paddingRight: "40px" }}>
            {sortedPlants.map((plant) => {
              const tended = new Date(plant.lastTended).toDateString() === new Date().toDateString();
              return (
                <PlantStatusCard
                  key={plant.id}
                  id={plant.id}
                  nickname={plant.nickname}
                  mood={plant.mood}
                  avatarUrl={plant.imageUrl}
                  tended={tended}
                  onClick={() => navigate(`/plant/${plant.id}`)}
                />
              );
            })}
          </div>
        </div>
      </motion.div>

      {/* Ambient card */}
      <motion.div
        className="px-5 mb-6"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.4 }}
      >
        <AmbientCard
          type={streakDays >= 7 ? "milestone" : "fact"}
          content={streakDays >= 7 ? ambientContent.milestone : ambientContent.fact}
        />
      </motion.div>

      {/* Quick actions section */}
      <motion.div
        className="px-5 mb-6"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.4 }}
      >
        <div
          className="mb-3"
          style={{
            fontFamily: "var(--unfurl-font-mono)",
            fontSize: "10px",
            fontWeight: 500,
            letterSpacing: "2px",
            textTransform: "uppercase",
            color: "rgba(42,8,24,0.45)",
          }}
        >
          Quick Actions
        </div>
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => navigate("/add-plant")}
            className="p-4 rounded-2xl text-left transition-all duration-200 active:scale-[0.97] hover:shadow-sm"
            style={{
              backgroundColor: "#FFFFFF",
              border: "1px solid rgba(79,12,40,0.08)",
            }}
          >
            <div
              style={{
                fontFamily: "var(--unfurl-font-display)",
                fontSize: "16px",
                fontWeight: 600,
                color: "var(--unfurl-dark)",
              }}
            >
              Add Plant
            </div>
            <div
              className="mt-1"
              style={{
                fontFamily: "var(--unfurl-font-body)",
                fontSize: "12px",
                fontWeight: 400,
                color: "rgba(42,8,24,0.45)",
              }}
            >
              Grow your collection
            </div>
          </button>
          <button
            onClick={() => navigate("/journal")}
            className="p-4 rounded-2xl text-left transition-all duration-200 active:scale-[0.97] hover:shadow-sm"
            style={{
              backgroundColor: "#FFFFFF",
              border: "1px solid rgba(79,12,40,0.08)",
            }}
          >
            <div
              style={{
                fontFamily: "var(--unfurl-font-display)",
                fontSize: "16px",
                fontWeight: 600,
                color: "var(--unfurl-dark)",
              }}
            >
              Journal
            </div>
            <div
              className="mt-1"
              style={{
                fontFamily: "var(--unfurl-font-body)",
                fontSize: "12px",
                fontWeight: 400,
                color: "rgba(42,8,24,0.45)",
              }}
            >
              View your moments
            </div>
          </button>
        </div>
      </motion.div>

      <BottomTabs />
    </div>
  );
}

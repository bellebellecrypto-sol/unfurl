import React, { useState, useMemo, useEffect, useCallback } from "react";
import { useParams, useNavigate } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowLeft,
  Droplets,
  Wind,
  RotateCcw,
  Eye,
  Scissors,
  Sparkles,
  Check,
  ChevronRight,
  X,
  Flame,
  Zap,
  Camera,
  Thermometer,
  Leaf,
} from "lucide-react";
import { moodConfig, type Mood } from "./plantData";
import { MoodPill } from "./MoodPill";
import { usePlants } from "./PlantStore";
import { tendVoiceLines } from "./PlantStore";
import { ACTION_XP } from "./gamification";

type Phase = "arrive" | "tend" | "knowledge" | "celebrate" | "bonus";

const careActions = [
  { id: "Water", icon: Droplets, label: "Water deeply", description: "Let water run through the drainage holes", time: "~30 sec" },
  { id: "Mist", icon: Wind, label: "Mist the leaves", description: "Humidity boost for tropical plants", time: "~15 sec" },
  { id: "Rotate", icon: RotateCcw, label: "Quarter turn", description: "Rotate for even growth", time: "~5 sec" },
  { id: "Observe", icon: Eye, label: "Check in", description: "Look for new growth, pests, or changes", time: "~30 sec" },
  { id: "Trim", icon: Scissors, label: "Prune", description: "Remove dead or yellowing leaves", time: "~60 sec" },
  { id: "Dust", icon: Sparkles, label: "Clean leaves", description: "Wipe gently with a damp cloth", time: "~45 sec" },
];

// Knowledge drops (contextual plant facts)
const knowledgeDrops = [
  "Monstera leaves develop holes — called fenestrations — to let wind pass through without snapping the leaf. Adaptation is beautiful.",
  "Snake plants perform CAM photosynthesis — they open their pores at night instead of during the day. Night workers.",
  "Bottom-watering ensures the entire root ball gets evenly moist. Top-watering can create dry pockets.",
  "Bright indirect light means about 10,000–20,000 lux. Your reading nook is probably perfect.",
  "Yellow leaves near the bottom = overwatering. Yellow at the top = underwatering. Location matters.",
  "Pothos can survive in almost no light because in the wild, it starts on the dark forest floor and climbs trees toward the sun.",
  "Notice which direction your plant leans. It's reaching for the light. Rotate 90° to even it out.",
  "Touch the soil 2 inches down. Still moist? Wait another day.",
  "In Victorian England, owning a Monstera was a status symbol. Only the wealthy had greenhouse space for tropicals.",
];

// Bonus challenges
const bonusChallenges = [
  { id: "photo", icon: Camera, text: "Take a close-up of the newest leaf", action: "Open Camera" },
  { id: "count", icon: Eye, text: "Count the total leaves on this plant", action: "I Counted" },
  { id: "rotate", icon: RotateCcw, text: "Rotate 90° clockwise for even growth", action: "Done" },
  { id: "touch", icon: Thermometer, text: "Touch the soil: dry, damp, or wet?", action: "Check Soil" },
];

function getRandomDrop(plantId: string): string {
  const idx = (parseInt(plantId.replace(/\D/g, "") || "0") + new Date().getDate()) % knowledgeDrops.length;
  return knowledgeDrops[idx];
}

function getRandomBonus() {
  return bonusChallenges[Math.floor(Math.random() * bonusChallenges.length)];
}

export function DailyTendFlow() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { plants, gamification, dispatch } = usePlants();
  const plant = useMemo(() => plants.find((p) => p.id === id), [id, plants]);

  const [phase, setPhase] = useState<Phase>("arrive");
  const [currentTaskIndex, setCurrentTaskIndex] = useState(0);
  const [completedTasks, setCompletedTasks] = useState<string[]>([]);
  const [prevMood, setPrevMood] = useState<Mood | null>(null);
  const [showBonus] = useState(() => Math.random() < 0.3);
  const [bonusChallenge] = useState(() => getRandomBonus());
  const [arriveTimer, setArriveTimer] = useState(false);

  // Suggested tasks based on plant mood
  const suggestedTasks = useMemo(() => {
    if (!plant) return careActions.slice(0, 3);
    const priority: string[] = [];
    if (plant.mood === "parched" || plant.mood === "wilting") priority.push("Water");
    if (plant.mood === "wilting") priority.push("Observe");
    if (plant.categories?.includes("fern") || plant.categories?.includes("tropical")) priority.push("Mist");
    priority.push("Rotate");
    if (!priority.includes("Observe")) priority.push("Observe");
    // Return unique tasks mapped
    const unique = [...new Set(priority)].slice(0, 4);
    return unique.map((id) => careActions.find((a) => a.id === id)!).filter(Boolean);
  }, [plant]);

  // Auto-advance from arrive phase
  useEffect(() => {
    if (phase === "arrive") {
      const timer = setTimeout(() => setArriveTimer(true), 3000);
      return () => clearTimeout(timer);
    }
  }, [phase]);

  const handleTaskDone = useCallback(() => {
    const task = suggestedTasks[currentTaskIndex];
    if (!task) return;
    setCompletedTasks((prev) => [...prev, task.id]);
    if (currentTaskIndex < suggestedTasks.length - 1) {
      setCurrentTaskIndex((i) => i + 1);
    } else {
      // All tasks done → knowledge drop
      setPhase("knowledge");
    }
  }, [currentTaskIndex, suggestedTasks]);

  const handleFinishTend = useCallback(() => {
    if (!plant) return;
    setPrevMood(plant.mood);
    dispatch({
      type: "TEND_PLANT",
      id: plant.id,
      actions: completedTasks.length > 0 ? completedTasks : ["Observe"],
    });
    setPhase("celebrate");
  }, [plant, completedTasks, dispatch]);

  if (!plant) {
    return (
      <div
        className="min-h-screen max-w-md mx-auto flex flex-col items-center justify-center px-6"
        style={{ backgroundColor: "#F2EEE8" }}
      >
        <p style={{ color: "rgba(42,8,24,0.4)" }}>Plant not found</p>
        <button
          onClick={() => navigate("/plants")}
          className="mt-4 transition-transform active:scale-[0.97]"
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
          Back to Plants
        </button>
      </div>
    );
  }

  const mood = moodConfig[plant.mood];
  const moodOverlay = `${mood.color}18`; // ~10% opacity

  // ── Render phases ──
  return (
    <div
      className="min-h-screen max-w-md mx-auto relative overflow-hidden"
      style={{ backgroundColor: "#F2EEE8" }}
    >
      <AnimatePresence mode="wait">
        {/* ═══════ PHASE 1: ARRIVE ═══════ */}
        {phase === "arrive" && (
          <motion.div
            key="arrive"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen flex flex-col items-center justify-center px-8"
            style={{
              background: `linear-gradient(180deg, ${moodOverlay} 0%, #F2EEE8 100%)`,
            }}
          >
            {/* Skip */}
            <button
              onClick={() => setPhase("tend")}
              className="absolute top-14 right-5"
              style={{
                fontFamily: "var(--unfurl-font-mono)",
                fontSize: "10px",
                fontWeight: 500,
                letterSpacing: "2px",
                textTransform: "uppercase" as const,
                color: "rgba(42,8,24,0.6)",
              }}
            >
              Skip
            </button>

            {/* Breathing circle */}
            <motion.div
              animate={{
                width: [80, 120, 80],
                height: [80, 120, 80],
                opacity: [0.6, 1, 0.6],
              }}
              transition={{
                duration: 3,
                repeat: 0,
                ease: "easeInOut",
              }}
              className="rounded-full flex items-center justify-center"
              style={{
                backgroundColor: `${mood.color}15`,
                border: `2px solid ${mood.color}30`,
              }}
            >
              <Sparkles className="w-8 h-8" strokeWidth={1.5} style={{ color: mood.color }} />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-8 text-center"
              style={{
                fontFamily: "var(--unfurl-font-body)",
                fontStyle: "italic",
                fontSize: "16px",
                fontWeight: 400,
                color: "rgba(42,8,24,0.5)",
                lineHeight: 1.6,
              }}
            >
              Take a moment with {plant.nickname}
            </motion.p>

            {/* Auto-advance or tap */}
            {arriveTimer && (
              <motion.button
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                onClick={() => setPhase("tend")}
                className="mt-10 transition-transform active:scale-[0.97]"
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
                Begin
              </motion.button>
            )}
          </motion.div>
        )}

        {/* ═══════ PHASE 2: TEND (one task at a time) ═══════ */}
        {phase === "tend" && (
          <motion.div
            key="tend"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.3 }}
            className="min-h-screen flex flex-col"
            style={{
              background: `linear-gradient(180deg, ${moodOverlay} 0%, #F2EEE8 100%)`,
            }}
          >
            {/* Top bar */}
            <div className="px-5 pt-14 pb-3 flex items-center justify-between">
              <button
                onClick={() => {
                  if (currentTaskIndex > 0) setCurrentTaskIndex((i) => i - 1);
                  else setPhase("arrive");
                }}
                className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{ backgroundColor: "rgba(42,8,24,0.06)" }}
              >
                <ArrowLeft className="w-5 h-5" strokeWidth={1.5} style={{ color: "#2A0818" }} />
              </button>
              <MoodPill mood={plant.mood} />
              <button
                onClick={() => navigate(-1)}
                className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{ backgroundColor: "rgba(42,8,24,0.06)" }}
              >
                <X className="w-5 h-5" strokeWidth={1.5} style={{ color: "#2A0818" }} />
              </button>
            </div>

            {/* Progress dots */}
            <div className="px-5 mb-8">
              <div className="flex gap-1.5">
                {suggestedTasks.map((_, i) => (
                  <div
                    key={i}
                    className="flex-1 h-1 rounded-full transition-all duration-300"
                    style={{
                      backgroundColor: i <= currentTaskIndex
                        ? mood.color
                        : "rgba(42,8,24,0.08)",
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Task card */}
            <div className="flex-1 px-5 flex flex-col">
              <AnimatePresence mode="wait">
                {suggestedTasks[currentTaskIndex] && (
                  <motion.div
                    key={suggestedTasks[currentTaskIndex].id}
                    initial={{ opacity: 0, x: 60 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -60, scale: 0.95 }}
                    transition={{ duration: 0.25, type: "spring", stiffness: 300, damping: 25 }}
                    className="flex-1 flex flex-col items-center justify-center text-center"
                  >
                    {(() => {
                      const task = suggestedTasks[currentTaskIndex];
                      const Icon = task.icon;
                      return (
                        <>
                          <div
                            className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6"
                            style={{ backgroundColor: `${mood.color}12` }}
                          >
                            <Icon className="w-8 h-8" strokeWidth={1.5} style={{ color: mood.color }} />
                          </div>

                          <h2
                            style={{
                              fontFamily: "var(--unfurl-font-display)",
                              fontSize: "22px",
                              fontWeight: 600,
                              color: "#2A0818",
                              lineHeight: 1.2,
                            }}
                          >
                            {task.label}
                          </h2>

                          <p
                            className="mt-2 max-w-[260px]"
                            style={{
                              fontFamily: "var(--unfurl-font-body)",
                              fontSize: "14px",
                              fontWeight: 400,
                              color: "rgba(42,8,24,0.5)",
                              lineHeight: 1.6,
                            }}
                          >
                            {task.description}
                          </p>

                          <p
                            className="mt-3"
                            style={{
                              fontFamily: "var(--unfurl-font-mono)",
                              fontSize: "10px",
                              fontWeight: 500,
                              letterSpacing: "2px",
                              textTransform: "uppercase" as const,
                              color: "rgba(42,8,24,0.55)",
                            }}
                          >
                            {task.time}
                          </p>

                          <button
                            onClick={handleTaskDone}
                            className="mt-8 flex items-center gap-2 transition-transform active:scale-[0.95]"
                            style={{
                              borderRadius: "50px",
                              padding: "12px 32px",
                              backgroundColor: "rgba(42,8,24,0.08)",
                              color: "#2A0818",
                              fontFamily: "var(--unfurl-font-body)",
                              fontSize: "14px",
                              fontWeight: 600,
                            }}
                          >
                            <Check className="w-4 h-4" strokeWidth={2} />
                            Done
                          </button>

                          <p
                            className="mt-4"
                            style={{
                              fontFamily: "var(--unfurl-font-mono)",
                              fontSize: "10px",
                              fontWeight: 500,
                              letterSpacing: "2px",
                              textTransform: "uppercase" as const,
                              color: "rgba(42,8,24,0.55)",
                            }}
                          >
                            {currentTaskIndex + 1} of {suggestedTasks.length}
                          </p>
                        </>
                      );
                    })()}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Skip to finish */}
              <div className="pb-10 pt-4 text-center">
                <button
                  onClick={() => {
                    if (completedTasks.length > 0) {
                      setPhase("knowledge");
                    }
                  }}
                  disabled={completedTasks.length === 0}
                  style={{
                    fontFamily: "var(--unfurl-font-mono)",
                    fontSize: "10px",
                    fontWeight: 500,
                    letterSpacing: "2px",
                    textTransform: "uppercase" as const,
                    color: completedTasks.length > 0 ? "rgba(42,8,24,0.6)" : "rgba(42,8,24,0.3)",
                  }}
                >
                  Skip remaining
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* ═══════ PHASE 3: KNOWLEDGE DROP ═══════ */}
        {phase === "knowledge" && (
          <motion.div
            key="knowledge"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="min-h-screen flex flex-col items-center justify-center px-6"
            style={{ backgroundColor: "#2A0818" }}
          >
            {/* Card */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.4 }}
              className="w-full p-6"
              style={{
                borderRadius: "16px",
                backgroundColor: "rgba(79,12,40,0.08)",
              }}
            >
              <p
                style={{
                  fontFamily: "var(--unfurl-font-mono)",
                  fontSize: "10px",
                  fontWeight: 500,
                  letterSpacing: "2px",
                  textTransform: "uppercase" as const,
                  color: "#4F0C28",
                  marginBottom: "12px",
                }}
              >
                <Leaf className="w-3 h-3 inline-block mr-1 -mt-0.5" strokeWidth={1.5} style={{ color: "#4F0C28" }} />
                Reading the Leaves
              </p>

              <p
                style={{
                  fontFamily: "var(--unfurl-font-body)",
                  fontStyle: "italic",
                  fontSize: "16px",
                  fontWeight: 400,
                  color: "#F2EEE8",
                  lineHeight: 1.7,
                }}
              >
                {getRandomDrop(plant.id)}
              </p>

              <p
                className="mt-4"
                style={{
                  fontFamily: "var(--unfurl-font-body)",
                  fontSize: "12px",
                  fontWeight: 400,
                  color: "rgba(242,238,232,0.5)",
                }}
              >
                Related to: your {plant.nickname}
              </p>
            </motion.div>

            {/* Continue CTA */}
            <motion.button
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              onClick={handleFinishTend}
              className="mt-8 flex items-center gap-2 transition-transform active:scale-[0.97]"
              style={{
                borderRadius: "50px",
                padding: "12px 32px",
                backgroundColor: "#BAD797",
                color: "#2A0818",
                fontFamily: "var(--unfurl-font-body)",
                fontSize: "14px",
                fontWeight: 600,
              }}
            >
              Continue
              <ChevronRight className="w-4 h-4" strokeWidth={2} />
            </motion.button>
          </motion.div>
        )}

        {/* ═══════ PHASE 4: CELEBRATE ═══════ */}
        {phase === "celebrate" && (
          <motion.div
            key="celebrate"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="min-h-screen flex flex-col items-center justify-center px-6"
            style={{ backgroundColor: "#2A0818" }}
          >
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.15, type: "spring", stiffness: 200, damping: 15 }}
            >
              <p
                style={{
                  fontFamily: "var(--unfurl-font-display)",
                  fontSize: "28px",
                  fontWeight: 600,
                  color: "#BAD797",
                  textAlign: "center",
                  lineHeight: 1.15,
                }}
              >
                All tended! <Leaf className="inline w-5 h-5 -mt-0.5" strokeWidth={1.5} />
              </p>
            </motion.div>

            {/* Streak */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mt-4 flex items-center gap-2"
            >
              <Flame className="w-4 h-4" strokeWidth={1.5} style={{ color: "#A3B4D4" }} />
              <span
                style={{
                  fontFamily: "var(--unfurl-font-mono)",
                  fontSize: "12px",
                  fontWeight: 500,
                  letterSpacing: "1px",
                  color: "rgba(242,238,232,0.5)",
                }}
              >
                {gamification.streak}-day streak
              </span>
            </motion.div>

            {/* Mood shift */}
            {prevMood && prevMood !== plant.mood && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="mt-5 flex items-center gap-3"
              >
                <MoodPill mood={prevMood} />
                <ChevronRight className="w-4 h-4" strokeWidth={1.5} style={{ color: "rgba(242,238,232,0.25)" }} />
                <MoodPill mood={plant.mood} />
                <Sparkles className="w-3.5 h-3.5" strokeWidth={1.5} style={{ color: "rgba(242,238,232,0.5)", marginLeft: "4px" }} />
              </motion.div>
            )}

            {/* XP earned */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="mt-5 flex items-center gap-2"
            >
              <Zap className="w-4 h-4" strokeWidth={1.5} style={{ color: "#BAD797" }} />
              <span
                style={{
                  fontFamily: "var(--unfurl-font-display)",
                  fontSize: "16px",
                  fontWeight: 600,
                  color: "#BAD797",
                }}
              >
                +{completedTasks.reduce((sum, a) => sum + (ACTION_XP[a] || 3), 0)} XP
              </span>
            </motion.div>

            {/* Actions summary */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="mt-5 flex flex-wrap gap-2 justify-center"
            >
              {completedTasks.map((a) => (
                <span
                  key={a}
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-1"
                  style={{ backgroundColor: "rgba(186,215,151,0.12)" }}
                >
                  <Check className="w-3 h-3" strokeWidth={2} style={{ color: "#BAD797" }} />
                  <span
                    style={{
                      fontFamily: "var(--unfurl-font-mono)",
                      fontSize: "10px",
                      fontWeight: 500,
                      letterSpacing: "1.5px",
                      textTransform: "uppercase" as const,
                      color: "rgba(242,238,232,0.6)",
                    }}
                  >
                    {a}
                  </span>
                </span>
              ))}
            </motion.div>

            {/* Voice line */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0 }}
              className="mt-6 text-center max-w-[280px]"
              style={{
                fontFamily: "var(--unfurl-font-body)",
                fontStyle: "italic",
                fontSize: "14px",
                fontWeight: 400,
                color: "rgba(242,238,232,0.4)",
                lineHeight: 1.6,
              }}
            >
              &ldquo;{(() => {
                const lines = tendVoiceLines[plant.id];
                const firstAction = completedTasks[0];
                if (lines && firstAction && lines[firstAction]) return lines[firstAction];
                return plant.personalityQuotes[plant.mood];
              })()}&rdquo;
            </motion.p>

            {/* Auto-advance after 3s to bonus or exit */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
              className="mt-10 w-full max-w-[300px] flex flex-col gap-3"
            >
              {showBonus ? (
                <button
                  onClick={() => setPhase("bonus")}
                  className="w-full transition-transform active:scale-[0.97]"
                  style={{
                    borderRadius: "50px",
                    padding: "12px 24px",
                    backgroundColor: "#BAD797",
                    color: "#2A0818",
                    fontFamily: "var(--unfurl-font-body)",
                    fontSize: "14px",
                    fontWeight: 600,
                  }}
                >
                  Continue
                </button>
              ) : (
                <>
                  <button
                    onClick={() => navigate(`/plant/${plant.id}`)}
                    className="w-full transition-transform active:scale-[0.97]"
                    style={{
                      borderRadius: "50px",
                      padding: "12px 24px",
                      backgroundColor: "#BAD797",
                      color: "#2A0818",
                      fontFamily: "var(--unfurl-font-body)",
                      fontSize: "14px",
                      fontWeight: 600,
                    }}
                  >
                    View {plant.nickname}
                  </button>
                  <button
                    onClick={() => navigate("/home")}
                    style={{
                      fontFamily: "var(--unfurl-font-mono)",
                      fontSize: "10px",
                      fontWeight: 500,
                      letterSpacing: "1.5px",
                      textTransform: "uppercase" as const,
                      color: "rgba(242,238,232,0.55)",
                      padding: "8px",
                    }}
                  >
                    Back to home
                  </button>
                </>
              )}
            </motion.div>
          </motion.div>
        )}

        {/* ═══════ PHASE 5: BONUS CHALLENGE ═══════ */}
        {phase === "bonus" && (
          <motion.div
            key="bonus"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="min-h-screen flex flex-col items-center justify-center px-6"
            style={{ backgroundColor: "#F2EEE8" }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.15, duration: 0.35 }}
              className="w-full p-6"
              style={{
                borderRadius: "16px",
                backgroundColor: "rgba(163,180,212,0.10)",
                border: "1px dashed #A3B4D4",
              }}
            >
              <p
                style={{
                  fontFamily: "var(--unfurl-font-mono)",
                  fontSize: "10px",
                  fontWeight: 500,
                  letterSpacing: "2px",
                  textTransform: "uppercase" as const,
                  color: "#A3B4D4",
                  marginBottom: "12px",
                }}
              >
                Bonus Challenge
              </p>

              <div className="flex items-start gap-4">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                  style={{ backgroundColor: "rgba(163,180,212,0.15)" }}
                >
                  {(() => {
                    const BonusIcon = bonusChallenge.icon;
                    return <BonusIcon className="w-6 h-6" strokeWidth={1.5} style={{ color: "#A3B4D4" }} />;
                  })()}
                </div>
                <p
                  style={{
                    fontFamily: "var(--unfurl-font-body)",
                    fontSize: "16px",
                    fontWeight: 500,
                    color: "#2A0818",
                    lineHeight: 1.5,
                  }}
                >
                  {bonusChallenge.text}
                </p>
              </div>

              <button
                onClick={() => navigate(`/plant/${plant.id}`)}
                className="w-full mt-5 transition-transform active:scale-[0.97]"
                style={{
                  borderRadius: "50px",
                  padding: "10px 24px",
                  backgroundColor: "#A3B4D4",
                  color: "#2A0818",
                  fontFamily: "var(--unfurl-font-body)",
                  fontSize: "14px",
                  fontWeight: 600,
                }}
              >
                {bonusChallenge.action}
              </button>
            </motion.div>

            {/* Skip */}
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              onClick={() => navigate(`/plant/${plant.id}`)}
              className="mt-5"
              style={{
                fontFamily: "var(--unfurl-font-mono)",
                fontSize: "10px",
                fontWeight: 500,
                letterSpacing: "1.5px",
                textTransform: "uppercase" as const,
                color: "rgba(42,8,24,0.6)",
                padding: "8px",
              }}
            >
              Maybe later
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
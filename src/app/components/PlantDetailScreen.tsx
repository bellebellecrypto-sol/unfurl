import React, { useState, useMemo, useRef, useCallback } from "react";
  import { useParams, useNavigate } from "react-router";
  import { motion, AnimatePresence } from "motion/react";
  import {
    ArrowLeft,
    Ellipsis,
    Droplets,
    Sun,
    Wind,
    Thermometer,
    Flower2,
    Skull,
    Pencil,
    Trash2,
    Check,
    X,
    RotateCcw,
    Camera,
    Lock,
    Sprout,
    MessageCircle,
    Dna,
    Trophy,
    Plus,
  } from "lucide-react";
  import { moodConfig, type Mood } from "./plantData";
  import { MoodPill } from "./MoodPill";
  import { usePlants } from "./PlantStore";
  import { CategoryPills } from "./CategoryPill";
  import { PlantCareLabels } from "./PlantCareLabels";
  import { CareTimeline } from "./CareTimeline";
  import { CareActivityLogger } from "./CareActivityLogger";
  import type { CareActionType } from "./plantData";

  // ── Mood overlay colors at low opacity ──
  const moodOverlay: Record<Mood, string> = {
    glowing: "rgba(79,12,40,0.08)",
    settled: "rgba(186,215,151,0.06)",
    parched: "rgba(92,58,46,0.08)",
    wilting: "rgba(185,28,58,0.08)",
    dormant: "rgba(163,180,212,0.06)",
  };

  // ── Knowledge tiers ──
  const tierIcons: Record<string, React.ElementType> = {
    Sprout, MessageCircle, Lock, Dna, Trophy,
  };

  const knowledgeTiers = [
    { icon: "Sprout", name: "Seedling", day: 1, desc: "Basic care info" },
    { icon: "MessageCircle", name: "Voice", day: 7, desc: "Personality unlocked" },
    { icon: "Lock", name: "Origins", day: 30, desc: "Native habitat & wild behavior" },
    { icon: "Dna", name: "Deep Knowledge", day: 90, desc: "Advanced care mastery" },
    { icon: "Trophy", name: "Mastery", day: 180, desc: "Complete plant expertise" },
  ];

  // ── Badge data ──
  const badgeData = [
    { id: "first-tend", name: "First Tend", earned: true, moodColor: "#4F0C28" },
    { id: "one-week", name: "One Week", earned: true, moodColor: "#BAD797" },
    { id: "first-photo", name: "First Photo", earned: true, moodColor: "#5C3A2E" },
    { id: "monthly", name: "Monthly Regular", earned: false, moodColor: "#A3B4D4" },
    { id: "crisis", name: "Crisis Averted", earned: false, moodColor: "#B91C3A" },
    { id: "glowing-ach", name: "Glowing Achievement", earned: false, moodColor: "#4F0C28"
  },
  ];

  function CareCard({
    icon: Icon,
    label,
    value,
    delay,
  }: {
    icon: React.ElementType;
    label: string;
    value: string;
    delay: number;
  }) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay, duration: 0.25 }}
        className="p-3.5"
        style={{
          borderRadius: "16px",
          backgroundColor: "#F2EEE8",
          border: "1px solid rgba(0,0,0,0.06)",
        }}
      >
        <Icon
          className="w-5 h-5 mb-2"
          style={{ color: "rgba(42,8,24,0.3)" }}
          strokeWidth={1.5}
        />
        <p
          style={{
            fontFamily: "var(--unfurl-font-mono)",
            fontSize: "10px",
            fontWeight: 500,
            letterSpacing: "2px",
            textTransform: "uppercase" as const,
            color: "rgba(42,8,24,0.6)",
          }}
        >
          {label}
        </p>
        <p
          className="mt-0.5"
          style={{
            fontFamily: "var(--unfurl-font-body)",
            fontSize: "13px",
            fontWeight: 600,
            color: "#2A0818",
          }}
        >
          {value}
        </p>
      </motion.div>
    );
  }

  export function PlantDetailScreen() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { plants, dispatch, tendLog } = usePlants();

    const plant = useMemo(() => plants.find((p) => p.id === id), [id, plants]);

    const [nickname, setNickname] = useState(plant?.nickname ?? "");
    const [notes, setNotes] = useState(plant?.notes ?? "");
    const [isEditingName, setIsEditingName] = useState(false);
    const [showDelete, setShowDelete] = useState(false);
    const [showOverflow, setShowOverflow] = useState(false);
    const [collapsed, setCollapsed] = useState(false);
    const [showActivityLogger, setShowActivityLogger] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    // Filter tend log to current plant only
    const plantTendLog = useMemo(() => {
      return tendLog.filter((entry) => entry.plantId === id);
    }, [tendLog, id]);

    const handleScroll = useCallback(() => {
      if (scrollRef.current) {
        setCollapsed(scrollRef.current.scrollTop > 180);
      }
    }, []);

    if (!plant) {
      return (
        <div
          className="min-h-screen max-w-md mx-auto flex flex-col items-center
  justify-center px-6"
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
    const quote = plant.personalityQuotes[plant.mood];
    const displayQuote = quote.length > 90 ? quote.slice(0, 87) + "\u2026" : quote;
    const daysOwned = Math.max(plant.daysSinceWatered + 5, 12); // mock days owned

    const handleSaveName = () => {
      dispatch({ type: "UPDATE_PLANT", id: plant.id, updates: { nickname: nickname.trim()
  || plant.nickname } });
      setIsEditingName(false);
    };

    const handleCancelName = () => {
      setNickname(plant.nickname);
      setIsEditingName(false);
    };

    const handleNotesBlur = () => {
      if (notes !== plant.notes) {
        dispatch({ type: "UPDATE_PLANT", id: plant.id, updates: { notes } });
      }
    };

    const handleTend = () => {
      dispatch({ type: "TEND_PLANT", id: plant.id });
    };

    const handleDelete = () => {
      dispatch({ type: "DELETE_PLANT", id: plant.id });
      setShowDelete(false);
      navigate("/plants");
    };

    const handleLogActivity = (actions: CareActionType[], note: string) => {
      dispatch({ 
        type: "TEND_PLANT", 
        id: plant.id, 
        actions: actions,
        observation: note 
      });
    };

    const isTended = plant.mood === "settled" && plant.daysSinceWatered === 0;

    // Care rhythm ring calculations
    const waterProgress = Math.min(plant.daysSinceWatered / plant.wateringFrequencyDays,
  1);
    const daysUntilWater = Math.max(plant.wateringFrequencyDays - plant.daysSinceWatered,
  0);
    const ringRadius = 52;
    const ringCircumference = 2 * Math.PI * ringRadius;
    const ringOffset = ringCircumference - waterProgress * ringCircumference;

    return (
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="min-h-screen max-w-md mx-auto overflow-y-auto"
        style={{ backgroundColor: "#F2EEE8" }}
      >
        {/* ─── Collapsed nav bar (shows on scroll) ─── */}
        <AnimatePresence>
          {collapsed && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="fixed top-0 left-0 right-0 z-30 max-w-md mx-auto flex
  items-center justify-between px-5"
              style={{
                height: "56px",
                paddingTop: "env(safe-area-inset-top, 0px)",
                backgroundColor: "#F2EEE8",
                borderBottom: "1px solid rgba(0,0,0,0.06)",
                backgroundImage: `linear-gradient(${moodOverlay[plant.mood]},
  ${moodOverlay[plant.mood]})`,
              }}
            >
              <button
                onClick={() => navigate(-1)}
                className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{ backgroundColor: "rgba(42,8,24,0.06)" }}
              >
                <ArrowLeft className="w-5 h-5" strokeWidth={1.5} style={{ color: "#2A0818"
   }} />
              </button>
              <p style={{
                fontFamily: "var(--unfurl-font-body)",
                fontSize: "16px",
                fontWeight: 600,
                color: "#2A0818",
              }}>
                {plant.nickname}
              </p>
              <button
                onClick={() => setShowOverflow(!showOverflow)}
                className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{ backgroundColor: "rgba(42,8,24,0.06)" }}
              >
                <Ellipsis className="w-5 h-5" strokeWidth={1.5} style={{ color: "#2A0818"
  }} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ─── MOOD ZONE (top ~40%) ─── */}
        <div
          className="relative"
          style={{
            background: `linear-gradient(180deg, ${moodOverlay[plant.mood]} 0%, #F2EEE8 
  100%)`,
            minHeight: "340px",
          }}
        >
          {/* Glowing mood — subtle radial glow */}
          {plant.mood === "glowing" && (
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: "radial-gradient(circle at 50% 70%, rgba(79,12,40,0.06) 0%, transparent 60%)",
              }}
            />
          )}

          {/* Parched mood — wavy lines */}
          {plant.mood === "parched" && (
            <svg className="absolute bottom-8 left-0 right-0 w-full pointer-events-none" 
  height="30" preserveAspectRatio="none">
              <path d="M0 15 Q50 5 100 15 Q150 25 200 15 Q250 5 300 15 Q350 25 400 15" 
  fill="none" stroke="rgba(92,58,46,0.03)" strokeWidth="1.5" />
              <path d="M0 22 Q50 12 100 22 Q150 32 200 22 Q250 12 300 22 Q350 32 400 22" 
  fill="none" stroke="rgba(92,58,46,0.03)" strokeWidth="1.5" />
            </svg>
          )}

          <div style={{ paddingTop: "54px", paddingLeft: "20px", paddingRight: "20px",
  paddingBottom: "40px" }}>
            {/* Nav row */}
            <div className="flex items-center justify-between mb-8">
              <motion.button
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
                onClick={() => navigate(-1)}
                className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{ backgroundColor: "rgba(42,8,24,0.06)", minWidth: 44, minHeight:
  44 }}
              >
                <ArrowLeft className="w-5 h-5" strokeWidth={1.5} style={{ color: "#2A0818"
   }} />
              </motion.button>

              <div className="relative">
                <motion.button
                  initial={{ opacity: 0, x: 8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3 }}
                  onClick={() => setShowOverflow(!showOverflow)}
                  className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: "rgba(42,8,24,0.06)", minWidth: 44, minHeight:
   44 }}
                >
                  <Ellipsis className="w-5 h-5" strokeWidth={1.5} style={{ color: 
  "#2A0818" }} />
                </motion.button>

                {/* Overflow menu */}
                <AnimatePresence>
                  {showOverflow && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9, y: -4 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.9, y: -4 }}
                      className="absolute right-0 top-12 overflow-hidden z-20
  min-w-[160px]"
                      style={{
                        borderRadius: "16px",
                        backgroundColor: "#F2EEE8",
                        border: "1px solid rgba(0,0,0,0.06)",
                      }}
                    >
                      <button
                        onClick={() => { setShowOverflow(false); setIsEditingName(true);
  }}
                        className="flex items-center gap-2.5 w-full px-4 py-3 text-left
  hover:bg-[rgba(42,8,24,0.03)] transition-colors"
                        style={{ fontFamily: "var(--unfurl-font-body)", fontSize: "14px",
  color: "#2A0818" }}
                      >
                        <Pencil className="w-4 h-4" strokeWidth={1.5} />
                        Edit Plant
                      </button>
                      <div className="h-px mx-3" style={{ backgroundColor: 
  "rgba(0,0,0,0.06)" }} />
                      <button
                        onClick={() => { setShowOverflow(false); setShowDelete(true); }}
                        className="flex items-center gap-2.5 w-full px-4 py-3 text-left
  hover:bg-[rgba(42,8,24,0.03)] transition-colors"
                        style={{ fontFamily: "var(--unfurl-font-body)", fontSize: "14px",
  color: "#B91C3A" }}
                      >
                        <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                        Delete Plant
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Plant name — display font */}
            {isEditingName ? (
              <div className="flex items-center gap-2 mb-2">
                <input
                  type="text"
                  value={nickname}
                  onChange={(e) => setNickname(e.target.value)}
                  autoFocus
                  className="flex-1 min-w-0 rounded-xl px-3 py-1.5 outline-none"
                  style={{
                    fontFamily: "var(--unfurl-font-display)",
                    fontSize: "28px",
                    fontWeight: 600,
                    backgroundColor: "rgba(42,8,24,0.06)",
                    color: "#2A0818",
                  }}
                />
                <button
                  onClick={handleSaveName}
                  className="w-8 h-8 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: "rgba(42,8,24,0.08)" }}
                >
                  <Check className="w-4 h-4" style={{ color: "#2A0818" }} strokeWidth={2} 
  />
                </button>
                <button
                  onClick={handleCancelName}
                  className="w-8 h-8 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: "rgba(42,8,24,0.06)" }}
                >
                  <X className="w-4 h-4" style={{ color: "#2A0818" }} strokeWidth={2} />
                </button>
              </div>
            ) : (
              <motion.h1
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                style={{
                  fontFamily: "var(--unfurl-font-display)",
                  fontSize: "28px",
                  fontWeight: 600,
                  color: "#2A0818",
                  lineHeight: 1.05,
                }}
              >
                {plant.nickname}
              </motion.h1>
            )}

            {/* Latin name — body font */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.15 }}
              className="mt-1"
              style={{
                fontFamily: "var(--unfurl-font-body)",
                fontSize: "12px",
                color: "rgba(42,8,24,0.6)",
              }}
            >
              {plant.latinName}
            </motion.p>

            {/* Personality quote — italic accent voice */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="mt-3"
              style={{
                fontFamily: "var(--unfurl-font-body)",
                fontStyle: "italic",
                fontSize: "15px",
                fontWeight: 400,
                color: "rgba(42,8,24,0.5)",
                lineHeight: 1.6,
              }}
            >
              &ldquo;{displayQuote}&rdquo;
            </motion.p>

            {/* Mood pill — centered */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="flex justify-center mt-5"
            >
              {/* Wilting: pulsing mood pill */}
              {plant.mood === "wilting" ? (
                <motion.div
                  animate={{ scale: [1, 1.02, 1] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                >
                  <MoodPill mood={plant.mood} />
                </motion.div>
              ) : (
                <MoodPill mood={plant.mood} />
              )}
            </motion.div>

            {/* Last tended — mono label */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-center mt-2"
              style={{
                fontFamily: "var(--unfurl-font-mono)",
                fontSize: "10px",
                fontWeight: 500,
                letterSpacing: "2px",
                textTransform: "uppercase" as const,
                color: "rgba(42,8,24,0.6)",
              }}
            >
              Last tended: {plant.daysSinceWatered === 0 ? "today" :
  plant.daysSinceWatered === 1 ? "yesterday" : `${plant.daysSinceWatered} days ago`}
            </motion.p>
          </div>
        </div>

        {/* ─── CONTENT ZONE ─── */}
        <div style={{ backgroundColor: "#F2EEE8" }}>

          {/* Section A — Action Buttons */}
          <div className="px-5 mt-1">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex gap-2 overflow-x-auto scrollbar-hide"
            >
              {/* Primary button */}
              <button
                onClick={() => navigate(`/plant/${plant.id}/tend`)}
                disabled={isTended}
                className="shrink-0 transition-transform active:scale-[0.97]"
                style={{
                  borderRadius: "50px",
                  padding: "10px 24px",
                  backgroundColor: isTended ? "rgba(42,8,24,0.06)" : "#2A0818",
                  color: isTended ? "rgba(42,8,24,0.4)" : "#F2EEE8",
                  fontFamily: "var(--unfurl-font-body)",
                  fontSize: "14px",
                  fontWeight: 600,
                }}
              >
                {isTended ? (
                  <span className="flex items-center gap-1.5">
                    <Check className="w-4 h-4" /> Tended
                  </span>
                ) : "Tend Now"}
              </button>
              {/* Secondary pills */}
              {[
                { label: "Water", icon: Droplets },
                { label: "Mist", icon: Wind },
                { label: "Rotate", icon: RotateCcw },
                { label: "Photo", icon: Camera },
              ].map((act) => (
                <button
                  key={act.label}
                  onClick={act.label === "Water" ? handleTend : undefined}
                  className="shrink-0 flex items-center gap-1.5 transition-transform
  active:scale-[0.97]"
                  style={{
                    borderRadius: "50px",
                    padding: "10px 20px",
                    border: "1px solid #2A0818",
                    backgroundColor: "transparent",
                    color: "#2A0818",
                    fontFamily: "var(--unfurl-font-body)",
                    fontSize: "13px",
                    fontWeight: 600,
                  }}
                >
                  <act.icon className="w-3.5 h-3.5" strokeWidth={1.5} />
                  {act.label}
                </button>
              ))}
            </motion.div>
          </div>

          {/* Section B — Care Rhythm Ring */}
          <div className="px-5 mt-8">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="flex items-center gap-6"
            >
              {/* Ring */}
              <div className="relative" style={{ width: 120, height: 120 }}>
                <svg width={120} height={120} className="rotate-[-90deg]">
                  <circle cx={60} cy={60} r={ringRadius} fill="none" 
  stroke="rgba(42,8,24,0.06)" strokeWidth={6} />
                  <motion.circle
                    cx={60} cy={60} r={ringRadius} fill="none"
                    stroke="#5C3A2E"
                    strokeWidth={6}
                    strokeLinecap="round"
                    strokeDasharray={ringCircumference}
                    initial={{ strokeDashoffset: ringCircumference }}
                    animate={{ strokeDashoffset: ringOffset }}
                    transition={{ duration: 1, ease: "easeOut", delay: 0.5 }}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center
  justify-center">
                  <span style={{
                    fontFamily: "var(--unfurl-font-mono)",
                    fontSize: "10px",
                    fontWeight: 500,
                    letterSpacing: "2px",
                    textTransform: "uppercase" as const,
                    color: "rgba(42,8,24,0.6)",
                  }}>
                    WATER
                  </span>
                  <span style={{
                    fontFamily: "var(--unfurl-font-body)",
                    fontSize: "16px",
                    fontWeight: 600,
                    color: "#2A0818",
                    marginTop: "2px",
                  }}>
                    {daysUntilWater === 0 ? "today" : `in ${daysUntilWater}d`}
                  </span>
                </div>
              </div>

              {/* Quick care info */}
              <div className="flex-1 space-y-3">
                {[
                  { icon: Sun, label: "Light", value: plant.light },
                  { icon: Wind, label: "Humidity", value: plant.humidity },
                  { icon: Thermometer, label: "Temp", value: plant.tempRange },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-2">
                    <item.icon className="w-4 h-4 shrink-0" strokeWidth={1.5} style={{ 
  color: "rgba(42,8,24,0.45)" }} />
                    <div>
                      <p style={{
                        fontFamily: "var(--unfurl-font-mono)",
                        fontSize: "10px",
                        fontWeight: 500,
                        letterSpacing: "2px",
                        textTransform: "uppercase" as const,
                        color: "rgba(42,8,24,0.6)",
                      }}>{item.label}</p>
                      <p style={{
                        fontFamily: "var(--unfurl-font-body)",
                        fontSize: "13px",
                        fontWeight: 500,
                        color: "#2A0818",
                      }}>{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Section B2 — Care Preferences */}
          <div className="px-5 mt-6">
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.38 }}
            >
              <p className="mb-2.5" style={{
                fontFamily: "var(--unfurl-font-mono)",
                fontSize: "10px",
                fontWeight: 500,
                letterSpacing: "2px",
                textTransform: "uppercase" as const,
                color: "rgba(42,8,24,0.6)",
              }}>
                Care Preferences
              </p>
              <PlantCareLabels
                wateringFrequencyDays={plant.wateringFrequencyDays}
                light={plant.light}
                humidity={plant.humidity}
                potting={plant.potting || "potted"}
                toxicToPets={plant.toxicToPets}
                variant="full"
              />
            </motion.div>
          </div>

          {/* Section B3 — Care History */}
          <div className="px-5 mt-8">
            <div className="flex items-center justify-between mb-3">
              <p style={{
                fontFamily: "var(--unfurl-font-mono)",
                fontSize: "10px",
                fontWeight: 500,
                letterSpacing: "2px",
                textTransform: "uppercase" as const,
                color: "rgba(42,8,24,0.6)",
              }}>
                Care History
              </p>
              <button
                onClick={() => setShowActivityLogger(true)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-transform active:scale-[0.95]"
                style={{
                  backgroundColor: "#4F0C28",
                  color: "#FFFFFF",
                }}
              >
                <Plus className="w-3.5 h-3.5" strokeWidth={2} />
                <span
                  style={{
                    fontFamily: "var(--unfurl-font-mono)",
                    fontSize: "10px",
                    fontWeight: 600,
                    letterSpacing: "1px",
                    textTransform: "uppercase",
                  }}
                >
                  Log Activity
                </span>
              </button>
            </div>
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="p-4 rounded-3xl"
              style={{
                backgroundColor: "#FFFFFF",
                border: "1px solid rgba(0,0,0,0.06)",
              }}
            >
              <CareTimeline entries={plantTendLog} maxDisplay={5} />
            </motion.div>
          </div>

          {/* Section C — Plant Knowledge (Progressive Unlock) */}
          <div className="px-5 mt-8">
            <p className="mb-3" style={{
              fontFamily: "var(--unfurl-font-mono)",
              fontSize: "10px",
              fontWeight: 500,
              letterSpacing: "2px",
              textTransform: "uppercase" as const,
              color: "rgba(42,8,24,0.6)",
            }}>
              Plant Knowledge
            </p>
            <div className="space-y-2">
              {knowledgeTiers.map((tier, i) => {
                const unlocked = daysOwned >= tier.day;
                const prevUnlocked = i === 0 || daysOwned >= knowledgeTiers[i - 1].day;
                if (i > 1 && !prevUnlocked) return null;
                const isNext = !unlocked && prevUnlocked;
                const daysLeft = tier.day - daysOwned;
                const progress = isNext ? Math.min(daysOwned / tier.day, 1) : 0;

                return (
                  <motion.div
                    key={tier.name}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + i * 0.06 }}
                    className="p-3.5 flex items-center gap-3"
                    style={{
                      borderRadius: "16px",
                      backgroundColor: "#F2EEE8",
                      border: "1px solid rgba(0,0,0,0.06)",
                      opacity: unlocked ? 1 : 0.6,
                    }}
                  >
                    {(() => {
                      const TierIcon = tierIcons[tier.icon];
                      return TierIcon ? <TierIcon className="w-5 h-5" strokeWidth={1.5} 
  style={{ color: "rgba(42,8,24,0.5)" }} /> : null;
                    })()}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p style={{
                          fontFamily: "var(--unfurl-font-body)",
                          fontSize: "14px",
                          fontWeight: 600,
                          color: "#2A0818",
                        }}>{tier.name}</p>
                        <span style={{
                          fontFamily: "var(--unfurl-font-mono)",
                          fontSize: "10px",
                          letterSpacing: "2px",
                          textTransform: "uppercase" as const,
                          color: "rgba(42,8,24,0.55)",
                        }}>Day {tier.day}</span>
                      </div>
                      <p style={{
                        fontFamily: "var(--unfurl-font-body)",
                        fontSize: "12px",
                        color: "rgba(42,8,24,0.6)",
                      }}>
                        {unlocked ? tier.desc : `Keep tending for ${daysLeft} more days`}
                      </p>
                      {isNext && (
                        <div className="mt-1.5 h-1 rounded-full overflow-hidden" style={{ 
  backgroundColor: "rgba(42,8,24,0.06)" }}>
                          <motion.div
                            className="h-full rounded-full"
                            style={{ backgroundColor: "#4F0C28" }}
                            initial={{ width: 0 }}
                            animate={{ width: `${progress * 100}%` }}
                            transition={{ duration: 0.6, delay: 0.5 }}
                          />
                        </div>
                      )}
                    </div>
                    {unlocked && (
                      <Check className="w-4 h-4 shrink-0" strokeWidth={2} style={{ color: 
  "#4F0C28" }} />
                    )}
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Section D — Unfurl Collection (Badges) */}
          <div className="px-5 mt-8">
            <p className="mb-3" style={{
              fontFamily: "var(--unfurl-font-mono)",
              fontSize: "10px",
              fontWeight: 500,
              letterSpacing: "2px",
              textTransform: "uppercase" as const,
              color: "rgba(42,8,24,0.6)",
            }}>
              Unfurl Collection
            </p>
            <div className="grid grid-cols-4 gap-2">
              {badgeData.map((badge, i) => (
                <motion.div
                  key={badge.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.45 + i * 0.05 }}
                  className="flex flex-col items-center justify-center"
                  style={{
                    width: "100%",
                    aspectRatio: "1/1",
                    borderRadius: "16px",
                    backgroundColor: badge.earned
                      ? `${badge.moodColor}18`
                      : "rgba(42,8,24,0.04)",
                  }}
                >
                  {badge.earned ? (
                    <Check className="w-5 h-5 mb-1" strokeWidth={2} style={{ color: 
  badge.moodColor }} />
                  ) : (
                    <span style={{ fontSize: "16px", opacity: 0.15, marginBottom: "4px"
  }}>?</span>
                  )}
                  <span style={{
                    fontFamily: "var(--unfurl-font-mono)",
                    fontSize: "10px",
                    fontWeight: 500,
                    letterSpacing: "1.5px",
                    textTransform: "uppercase" as const,
                    color: badge.earned ? badge.moodColor : "rgba(42,8,24,0.55)",
                    textAlign: "center",
                    lineHeight: 1.2,
                    padding: "0 2px",
                  }}>
                    {badge.name}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Section E — Growth Log */}
          <div className="px-5 mt-8">
            <p className="mb-3" style={{
              fontFamily: "var(--unfurl-font-mono)",
              fontSize: "10px",
              fontWeight: 500,
              letterSpacing: "2px",
              textTransform: "uppercase" as const,
              color: "rgba(42,8,24,0.6)",
            }}>
              Growth Log
            </p>
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex items-center gap-3 p-4"
              style={{
                borderRadius: "16px",
                backgroundColor: "rgba(42,8,24,0.03)",
                border: "1px solid rgba(0,0,0,0.06)",
              }}
            >
              <Camera className="w-6 h-6 shrink-0" strokeWidth={1.5} style={{ color: 
  "rgba(42,8,24,0.2)" }} />
              <div>
                <p style={{
                  fontFamily: "var(--unfurl-font-body)",
                  fontSize: "14px",
                  fontWeight: 600,
                  color: "#2A0818",
                }}>Take your first photo</p>
                <p style={{
                  fontFamily: "var(--unfurl-font-body)",
                  fontStyle: "italic",
                  fontSize: "12px",
                  color: "rgba(42,8,24,0.6)",
                   marginTop: "2px",
                }}>
                  One photo a month. Watch the change.
                </p>
              </div>
            </motion.div>
          </div>

          {/* Section F — Notes */}
          <div className="px-5 mt-8 mb-10">
            <p className="mb-3" style={{
              fontFamily: "var(--unfurl-font-mono)",
              fontSize: "10px",
              fontWeight: 500,
              letterSpacing: "2px",
              textTransform: "uppercase" as const,
              color: "rgba(42,8,24,0.6)",
            }}>
              Notes
            </p>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              onBlur={handleNotesBlur}
              placeholder="Where I bought it, why I love it..."
              rows={3}
              className="w-full px-3.5 py-3 outline-none transition-all resize-none"
              style={{
                borderRadius: "12px",
                backgroundColor: "rgba(42,8,24,0.03)",
                border: "1px solid rgba(0,0,0,0.06)",
                color: "#2A0818",
                fontFamily: "var(--unfurl-font-body)",
                fontSize: "14px",
                lineHeight: 1.6,
              }}
            />
          </div>
        </div>

        {/* Delete confirmation bottom sheet */}
        <AnimatePresence>
          {showDelete && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-end justify-center"
              style={{ backgroundColor: "rgba(42,8,24,0.3)" }}
              onClick={() => setShowDelete(false)}
            >
              <motion.div
                initial={{ y: 300, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 300, opacity: 0 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-md p-6"
                style={{
                  borderRadius: "16px 16px 0 0",
                  backgroundColor: "#F2EEE8",
                  paddingBottom: "48px",
                }}
              >
                <div className="w-9 h-1.5 rounded-full mx-auto mb-6" style={{ 
  backgroundColor: "rgba(42,8,24,0.12)" }} />
                <div className="flex flex-col items-center text-center">
                  <div
                    className="w-16 h-16 flex items-center justify-center mb-4"
                    style={{ borderRadius: "16px", backgroundColor: "rgba(185,28,58,0.08)"
   }}
                  >
                    <Trash2 className="w-7 h-7" strokeWidth={1.5} style={{ color: 
  "#B91C3A" }} />
                  </div>
                  <h2 style={{ color: "#2A0818" }}>Delete {plant.nickname}?</h2>
                  <p className="mt-2 mb-6" style={{
                    fontFamily: "var(--unfurl-font-body)",
                    fontSize: "14px",
                    color: "rgba(42,8,24,0.6)",
                    lineHeight: 1.5,
                  }}>
                    This will permanently remove this plant from your collection.
                  </p>
                  <div className="flex gap-3 w-full">
                    <button
                      onClick={() => setShowDelete(false)}
                      className="flex-1 transition-colors"
                      style={{
                        borderRadius: "50px",
                        padding: "10px 24px",
                        border: "1px solid #2A0818",
                        backgroundColor: "transparent",
                        color: "#2A0818",
                        fontFamily: "var(--unfurl-font-body)",
                        fontSize: "14px",
                        fontWeight: 600,
                      }}
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleDelete}
                      className="flex-1 transition-colors"
                      style={{
                        borderRadius: "50px",
                        padding: "10px 24px",
                        backgroundColor: "#B91C3A",
                        color: "#FFFFFF",
                        fontFamily: "var(--unfurl-font-body)",
                        fontSize: "14px",
                        fontWeight: 600,
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Care Activity Logger Modal */}
        <CareActivityLogger
          isOpen={showActivityLogger}
          onClose={() => setShowActivityLogger(false)}
          onSubmit={handleLogActivity}
          plantNickname={plant.nickname}
        />
      </div>
    );
  }
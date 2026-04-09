import React, { useState, useMemo } from "react";
import { useNavigate } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowLeft,
  Search,
  Sun,
  CloudSun,
  Cloud,
  CloudMoon,
  Sparkles,
  Smile,
  Droplets,
  AlertTriangle,
  Moon,
  Leaf,
  CircleCheck,
  PawPrint,
  Flower2,
  TreePine,
} from "lucide-react";
import { speciesDatabase, type SpeciesInfo } from "./speciesDatabase";
import { usePlants } from "./PlantStore";
import type { Mood, PlantEntry, Potting } from "./plantData";
import { CategoryPills } from "./CategoryPill";
import { PlantCareLabels } from "./PlantCareLabels";

type Step = "species" | "nickname" | "light" | "potting" | "condition" | "notes" | "summary";

const STEPS: Step[] = ["species", "nickname", "light", "potting", "condition", "notes", "summary"];

const lightOptions = [
  { key: "Direct sun", icon: Sun, desc: "South-facing window, full sun" },
  { key: "Bright indirect", icon: CloudSun, desc: "Near a window, no direct rays" },
  { key: "Medium indirect", icon: Cloud, desc: "A few feet from a window" },
  { key: "Low light", icon: CloudMoon, desc: "Corner, hallway, or north-facing" },
];

const conditionOptions: { key: Mood; icon: React.ElementType; label: string; desc: string }[] = [
  { key: "glowing", icon: Sparkles, label: "Thriving", desc: "New growth, vibrant color" },
  { key: "settled", icon: Smile, label: "Doing fine", desc: "Stable, no concerns" },
  { key: "parched", icon: Droplets, label: "Thirsty", desc: "Dry soil, drooping slightly" },
  { key: "wilting", icon: AlertTriangle, label: "Struggling", desc: "Yellow leaves, browning" },
  { key: "dormant", icon: Moon, label: "Resting", desc: "No growth, seasonal pause" },
];

const pottingOptions: { key: Potting; icon: React.ElementType; label: string; desc: string }[] = [
  { key: "potted", icon: Flower2, label: "Potted", desc: "In a pot or container indoors" },
  { key: "garden", icon: TreePine, label: "Planted in garden", desc: "Planted directly in outdoor soil" },
  { key: "either", icon: Sun, label: "Either / flexible", desc: "Works in a pot or in the ground" },
];

export function AddPlantFlow() {
  const navigate = useNavigate();
  const { dispatch } = usePlants();

  const [step, setStep] = useState<Step>("species");
  const [direction, setDirection] = useState(1);

  // Form state
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSpecies, setSelectedSpecies] = useState<SpeciesInfo | null>(null);
  const [nickname, setNickname] = useState("");
  const [lightChoice, setLightChoice] = useState("");
  const [potting, setPotting] = useState<Potting | "">("");
  const [condition, setCondition] = useState<Mood | "">("");
  const [notes, setNotes] = useState("");
  const [done, setDone] = useState(false);

  const stepIndex = STEPS.indexOf(step);
  const progress = (stepIndex + 1) / STEPS.length;

  const filteredSpecies = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return speciesDatabase;
    return speciesDatabase.filter(
      (s) =>
        s.species.toLowerCase().includes(q) ||
        s.latinName.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const goTo = (s: Step) => {
    const from = STEPS.indexOf(step);
    const to = STEPS.indexOf(s);
    setDirection(to > from ? 1 : -1);
    setStep(s);
  };

  const canAdvance = () => {
    switch (step) {
      case "species": return !!selectedSpecies;
      case "nickname": return nickname.trim().length > 0;
      case "light": return !!lightChoice;
      case "potting": return !!potting;
      case "condition": return !!condition;
      case "notes": return true;
      case "summary": return true;
    }
  };

  const handleNext = () => {
    const i = STEPS.indexOf(step);
    if (i < STEPS.length - 1) {
      goTo(STEPS[i + 1]);
    }
  };

  const handleBack = () => {
    const i = STEPS.indexOf(step);
    if (i > 0) {
      goTo(STEPS[i - 1]);
    } else {
      navigate(-1);
    }
  };

  const handleAddPlant = () => {
    if (!selectedSpecies || !condition) return;
    const newPlant: PlantEntry = {
      id: `plant-${Date.now()}`,
      nickname: nickname.trim(),
      species: selectedSpecies.species,
      latinName: selectedSpecies.latinName,
      personality: selectedSpecies.personality,
      mood: condition,
      categories: selectedSpecies.categories,
      daysSinceWatered: condition === "parched" || condition === "wilting" ? 5 : 0,
      lastWateredDate: "Just now",
      wateringFrequencyDays: selectedSpecies.wateringFrequencyDays,
      light: lightChoice || selectedSpecies.light,
      humidity: selectedSpecies.humidity,
      tempRange: selectedSpecies.tempRange,
      soilMix: selectedSpecies.soilMix,
      toxicToPets: selectedSpecies.toxicToPets,
      notes: notes.trim(),
      personalityQuotes: selectedSpecies.personalityQuotes,
      potting: potting || selectedSpecies.potting,
    };
    dispatch({ type: "ADD_PLANT", plant: newPlant });
    setDone(true);
  };

  // ── Done screen ──
  if (done) {
    return (
      <div
        className="min-h-screen max-w-md mx-auto flex flex-col items-center justify-center px-6"
        style={{ backgroundColor: "var(--unfurl-surface)" }}
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          className="w-20 h-20 rounded-full flex items-center justify-center mb-6"
          style={{ backgroundColor: "rgba(186,215,151,0.25)" }}
        >
          <Leaf className="w-10 h-10" style={{ color: "#B8FF4A" }} />
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          style={{
            fontFamily: "var(--unfurl-font-display)",
            fontSize: "28px",
            fontWeight: 600,
            color: "var(--unfurl-dark)",
          }}
        >
          Welcome, {nickname}!
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-2 text-center"
          style={{
            fontFamily: "var(--unfurl-font-mono)",
            fontStyle: "italic",
            fontSize: "14px",
            color: "rgba(42,8,24,0.6)",
          }}
        >
          Your {selectedSpecies?.species} has joined the collection.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="flex flex-col gap-3 mt-8 w-full"
        >
          <button
            onClick={() => navigate("/plants")}
            className="w-full py-3.5 rounded-full transition-transform active:scale-[0.97]"
            style={{
              backgroundColor: "var(--unfurl-hero)",
              color: "#FFFFFF",
              fontFamily: "var(--unfurl-font-body)",
              fontSize: "16px",
              fontWeight: 600,
            }}
          >
            View My Plants
          </button>
          <button
            onClick={() => navigate("/")}
            className="py-2"
            style={{
              fontFamily: "var(--unfurl-font-body)",
              fontSize: "13px",
              color: "rgba(42,8,24,0.6)",
            }}
          >
            Go home
          </button>
        </motion.div>
      </div>
    );
  }

  const variants = {
    enter: (d: number) => ({ x: d > 0 ? 260 : -260, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (d: number) => ({ x: d > 0 ? -260 : 260, opacity: 0 }),
  };

  return (
    <div
      className="min-h-screen max-w-md mx-auto flex flex-col"
      style={{ backgroundColor: "var(--unfurl-surface)" }}
    >
      {/* Top bar */}
      <div className="px-5 pt-14 pb-4 flex items-center gap-3">
        <button
          onClick={handleBack}
          className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
          style={{ backgroundColor: "rgba(42,8,24,0.05)" }}
        >
          <ArrowLeft className="w-5 h-5" strokeWidth={1.5} style={{ color: "var(--unfurl-dark)" }} />
        </button>
        <div className="flex-1">
          {/* Progress bar */}
          <div
            className="h-1.5 rounded-full overflow-hidden"
            style={{ backgroundColor: "rgba(42,8,24,0.06)" }}
          >
            <motion.div
              className="h-full rounded-full"
              style={{ backgroundColor: "var(--unfurl-hero)" }}
              animate={{ width: `${progress * 100}%` }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            />
          </div>
        </div>
        <button
          onClick={() => navigate(-1)}
          className="shrink-0"
          style={{
            fontFamily: "var(--unfurl-font-body)",
            fontSize: "14px",
            color: "rgba(42,8,24,0.6)",
          }}
        >
          Cancel
        </button>
      </div>

      {/* Card area */}
      <div className="flex-1 px-5 overflow-hidden relative">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={step}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="flex flex-col"
          >
            {/* ── Step: Species ── */}
            {step === "species" && (
              <div>
                <StepHeader
                  title="What kind of plant?"
                  subtitle="Search or browse to find your species"
                />
                <div className="relative mb-4">
                  <Search
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none"
                    strokeWidth={1.5}
                    style={{ color: "rgba(42,8,24,0.3)" }}
                  />
                  <input
                    type="text"
                    placeholder="Search species..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-xl border-2 outline-none transition-all focus:border-[rgba(79,12,40,0.30)] focus:ring-2 focus:ring-[rgba(79,12,40,0.08)]"
                    style={{
                      backgroundColor: "var(--unfurl-surface)",
                      borderColor: "rgba(42,8,24,0.10)",
                      color: "var(--unfurl-dark)",
                      fontFamily: "var(--unfurl-font-body)",
                      fontSize: "14px",
                    }}
                  />
                </div>
                <div className="space-y-2 max-h-[50vh] overflow-y-auto pb-4 -mx-1 px-1">
                  {filteredSpecies.map((sp) => {
                    const selected = selectedSpecies?.species === sp.species;
                    return (
                      <button
                        key={sp.species}
                        onClick={() => {
                          setSelectedSpecies(sp);
                          if (!nickname) setNickname(sp.species);
                          if (!potting) setPotting(sp.potting);
                        }}
                        className="w-full rounded-3xl p-4 text-left transition-all active:scale-[0.98]"
                        style={{
                          backgroundColor: selected
                            ? "rgba(79,12,40,0.15)"
                            : "var(--unfurl-surface)",
                          border: selected
                            ? "2px solid #4F0C28"
                            : "1px solid var(--unfurl-neutral)",
                        }}
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <p
                              style={{
                                fontFamily: "var(--unfurl-font-display)",
                                fontSize: "16px",
                                fontWeight: 600,
                                color: "var(--unfurl-dark)",
                              }}
                            >
                              {sp.species}
                            </p>
                            <p
                              className="mt-0.5"
                              style={{
                                fontFamily: "var(--unfurl-font-mono)",
                                fontSize: "11px",
                                color: "rgba(42,8,24,0.6)",
                              }}
                            >
                              {sp.latinName}
                            </p>
                          </div>
                          <div className="flex items-center gap-2">
                            {sp.toxicToPets && (
                              <PawPrint
                                className="w-3.5 h-3.5"
                                strokeWidth={1.5}
                                style={{ color: "#B91C3A" }}
                              />
                            )}
                            {selected && (
                              <CircleCheck
                                className="w-5 h-5"
                                style={{ color: "#4F0C28" }}
                              />
                            )}
                          </div>
                        </div>
                        <div className="flex items-center gap-3 mt-2">
                          <InfoChip label={sp.light} />
                          <InfoChip label={`Every ${sp.wateringFrequencyDays}d`} />
                          <InfoChip label={sp.humidity} />
                        </div>
                        <div className="flex items-center gap-2 mt-1.5">
                          <InfoChip label={sp.potting === "potted" ? "Potted" : sp.potting === "garden" ? "Garden" : "Pot/Garden"} />
                          <InfoChip label={sp.toxicToPets ? "Toxic to pets" : "Pet safe"} />
                        </div>
                        <div className="mt-2">
                          <CategoryPills categories={sp.categories} />
                        </div>
                      </button>
                    );
                  })}
                  {filteredSpecies.length === 0 && (
                    <p
                      className="text-center py-8"
                      style={{
                        fontFamily: "var(--unfurl-font-mono)",
                        fontStyle: "italic",
                        fontSize: "13px",
                        color: "rgba(42,8,24,0.6)",
                      }}
                    >
                      No species found
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* ── Step: Nickname ── */}
            {step === "nickname" && (
              <div>
                <StepHeader
                  title="Name your plant"
                  subtitle="Give it a personality — or just keep the species name"
                />
                <div className="mt-2">
                  <input
                    type="text"
                    placeholder="e.g. Monty, Fern Baby, Gerald..."
                    value={nickname}
                    onChange={(e) => setNickname(e.target.value)}
                    autoFocus
                    className="w-full px-4 py-4 rounded-xl border-2 outline-none transition-all focus:border-[rgba(79,12,40,0.30)] focus:ring-2 focus:ring-[rgba(79,12,40,0.08)]"
                    style={{
                      backgroundColor: "var(--unfurl-surface)",
                      borderColor: "rgba(42,8,24,0.10)",
                      color: "var(--unfurl-dark)",
                      fontFamily: "var(--unfurl-font-display)",
                      fontSize: "22px",
                      fontWeight: 600,
                    }}
                  />
                  {selectedSpecies && (
                    <p
                      className="mt-3"
                      style={{
                        fontFamily: "var(--unfurl-font-body)",
                        fontSize: "13px",
                        color: "rgba(42,8,24,0.6)",
                      }}
                    >
                      {selectedSpecies.species} &middot; {selectedSpecies.latinName}
                    </p>
                  )}
                </div>

                {/* Quick suggestion chips */}
                {selectedSpecies && (
                  <div className="flex flex-wrap gap-2 mt-5">
                    {[selectedSpecies.species, `Baby ${selectedSpecies.species.split(" ")[0]}`, `Little ${selectedSpecies.species.split(" ")[0]}`].map(
                      (sug) => (
                        <button
                          key={sug}
                          onClick={() => setNickname(sug)}
                          className="rounded-full px-4 py-2 transition-all active:scale-[0.95]"
                          style={{
                            border: "1px solid var(--unfurl-neutral)",
                            backgroundColor:
                              nickname === sug
                                ? "rgba(79,12,40,0.10)"
                                : "var(--unfurl-surface)",
                            fontFamily: "var(--unfurl-font-body)",
                            fontSize: "13px",
                            color: "var(--unfurl-dark)",
                          }}
                        >
                          {sug}
                        </button>
                      )
                    )}
                  </div>
                )}
              </div>
            )}

            {/* ── Step: Light ── */}
            {step === "light" && (
              <div>
                <StepHeader
                  title="Where does it live?"
                  subtitle="Pick the light level closest to its spot"
                />
                <div className="space-y-2.5 mt-1">
                  {lightOptions.map((opt) => {
                    const selected = lightChoice === opt.key;
                    const Icon = opt.icon;
                    return (
                      <button
                        key={opt.key}
                        onClick={() => setLightChoice(opt.key)}
                        className="w-full flex items-center gap-4 rounded-3xl p-4 text-left transition-all active:scale-[0.98]"
                        style={{
                          backgroundColor: selected
                            ? "rgba(79,12,40,0.15)"
                            : "var(--unfurl-surface)",
                          border: selected
                            ? "2px solid #4F0C28"
                            : "1px solid var(--unfurl-neutral)",
                        }}
                      >
                        <div
                          className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
                          style={{
                            backgroundColor: selected
                              ? "rgba(79,12,40,0.3)"
                              : "rgba(42,8,24,0.04)",
                          }}
                        >
                          <Icon
                            className="w-6 h-6"
                            strokeWidth={1.5}
                            style={{
                              color: selected
                                ? "var(--unfurl-hero)"
                                : "rgba(42,8,24,0.3)",
                            }}
                          />
                        </div>
                        <div>
                          <p
                            style={{
                              fontFamily: "var(--unfurl-font-display)",
                              fontSize: "16px",
                              fontWeight: 600,
                              color: "var(--unfurl-dark)",
                            }}
                          >
                            {opt.key}
                          </p>
                          <p
                            className="mt-0.5"
                            style={{
                              fontFamily: "var(--unfurl-font-body)",
                              fontSize: "12px",
                              color: "rgba(42,8,24,0.6)",
                            }}
                          >
                            {opt.desc}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Match hint */}
                {selectedSpecies && lightChoice && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-4 rounded-2xl p-3"
                    style={{
                      backgroundColor:
                        lightChoice === selectedSpecies.light
                          ? "rgba(79,12,40,0.08)"
                          : "rgba(185,28,58,0.06)",
                      border:
                        lightChoice === selectedSpecies.light
                          ? "1px solid rgba(79,12,40,0.3)"
                          : "1px solid rgba(185,28,58,0.15)",
                    }}
                  >
                    <p
                      style={{
                        fontFamily: "var(--unfurl-font-body)",
                        fontSize: "13px",
                        color:
                          lightChoice === selectedSpecies.light
                            ? "#4F0C28"
                            : "#B91C3A",
                        lineHeight: 1.5,
                      }}
                    >
                      {lightChoice === selectedSpecies.light
                        ? `Perfect match! ${selectedSpecies.species} loves ${lightChoice.toLowerCase()}.`
                        : `${selectedSpecies.species} prefers ${selectedSpecies.light.toLowerCase()}. This might work, but keep an eye on it.`}
                    </p>
                  </motion.div>
                )}
              </div>
            )}

            {/* ── Step: Potting ── */}
            {step === "potting" && (
              <div>
                <StepHeader
                  title="How's it potted?"
                  subtitle="Select the potting type"
                />
                <div className="space-y-2.5 mt-1">
                  {pottingOptions.map((opt) => {
                    const selected = potting === opt.key;
                    const Icon = opt.icon;
                    return (
                      <button
                        key={opt.key}
                        onClick={() => setPotting(opt.key)}
                        className="w-full flex items-center gap-4 rounded-3xl p-4 text-left transition-all active:scale-[0.98]"
                        style={{
                          backgroundColor: selected
                            ? "rgba(79,12,40,0.15)"
                            : "var(--unfurl-surface)",
                          border: selected
                            ? "2px solid #4F0C28"
                            : "1px solid var(--unfurl-neutral)",
                        }}
                      >
                        <div
                          className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
                          style={{
                            backgroundColor: selected
                              ? "rgba(79,12,40,0.3)"
                              : "rgba(42,8,24,0.04)",
                          }}
                        >
                          <Icon
                            className="w-6 h-6"
                            strokeWidth={1.5}
                            style={{
                              color: selected
                                ? "var(--unfurl-hero)"
                                : "rgba(42,8,24,0.3)",
                            }}
                          />
                        </div>
                        <div>
                          <p
                            style={{
                              fontFamily: "var(--unfurl-font-display)",
                              fontSize: "16px",
                              fontWeight: 600,
                              color: "var(--unfurl-dark)",
                            }}
                          >
                            {opt.label}
                          </p>
                          <p
                            className="mt-0.5"
                            style={{
                              fontFamily: "var(--unfurl-font-body)",
                              fontSize: "12px",
                              color: "rgba(42,8,24,0.6)",
                            }}
                          >
                            {opt.desc}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* ── Step: Condition ── */}
            {step === "condition" && (
              <div>
                <StepHeader
                  title="How's it looking?"
                  subtitle="This sets its starting mood in Unfurl"
                />
                <div className="space-y-2.5 mt-1">
                  {conditionOptions.map((opt) => {
                    const selected = condition === opt.key;
                    const Icon = opt.icon;
                    return (
                      <button
                        key={opt.key}
                        onClick={() => setCondition(opt.key)}
                        className="w-full flex items-center gap-4 rounded-3xl p-4 text-left transition-all active:scale-[0.98]"
                        style={{
                          backgroundColor: selected
                            ? "rgba(79,12,40,0.15)"
                            : "var(--unfurl-surface)",
                          border: selected
                            ? "2px solid #4F0C28"
                            : "1px solid var(--unfurl-neutral)",
                        }}
                      >
                        <div
                          className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
                          style={{
                            backgroundColor: selected
                              ? "rgba(79,12,40,0.3)"
                              : "rgba(42,8,24,0.04)",
                          }}
                        >
                          <Icon
                            className="w-6 h-6"
                            strokeWidth={1.5}
                            style={{
                              color: selected
                                ? "var(--unfurl-hero)"
                                : "rgba(42,8,24,0.3)",
                            }}
                          />
                        </div>
                        <div>
                          <p
                            style={{
                              fontFamily: "var(--unfurl-font-display)",
                              fontSize: "16px",
                              fontWeight: 600,
                              color: "var(--unfurl-dark)",
                            }}
                          >
                            {opt.label}
                          </p>
                          <p
                            className="mt-0.5"
                            style={{
                              fontFamily: "var(--unfurl-font-body)",
                              fontSize: "12px",
                              color: "rgba(42,8,24,0.6)",
                            }}
                          >
                            {opt.desc}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* ── Step: Notes ── */}
            {step === "notes" && (
              <div>
                <StepHeader
                  title="Any notes?"
                  subtitle="Optional — add context like location, repotting date, etc."
                />
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. On the bedroom windowsill, repotted last month..."
                  rows={5}
                  autoFocus
                  className="w-full rounded-2xl px-4 py-3.5 outline-none transition-all resize-none border-2 focus:border-[rgba(79,12,40,0.30)] focus:ring-2 focus:ring-[rgba(79,12,40,0.08)] mt-2"
                  style={{
                    backgroundColor: "var(--unfurl-surface)",
                    borderColor: "rgba(42,8,24,0.10)",
                    color: "var(--unfurl-dark)",
                    fontFamily: "var(--unfurl-font-body)",
                    fontSize: "14px",
                    lineHeight: 1.6,
                  }}
                />
                <p
                  className="mt-2 text-right"
                  style={{
                    fontFamily: "var(--unfurl-font-mono)",
                    fontSize: "11px",
                    color: "rgba(42,8,24,0.55)",
                  }}
                >
                  {notes.length > 0 ? `${notes.length} characters` : "Skip if you prefer"}
                </p>
              </div>
            )}

            {/* ── Step: Summary ── */}
            {step === "summary" && selectedSpecies && (
              <div>
                <StepHeader
                  title="Looking good!"
                  subtitle="Review your new plant before adding"
                />
                <div
                  className="rounded-3xl p-5 mt-1"
                  style={{
                    backgroundColor: "var(--unfurl-surface)",
                    border: "1px solid var(--unfurl-neutral)",
                  }}
                >
                  {/* Name + species */}
                  <p
                    style={{
                      fontFamily: "var(--unfurl-font-display)",
                      fontSize: "24px",
                      fontWeight: 600,
                      color: "var(--unfurl-dark)",
                      lineHeight: 1.1,
                    }}
                  >
                    {nickname}
                  </p>
                  <p
                    className="mt-1"
                    style={{
                      fontFamily: "var(--unfurl-font-mono)",
                      fontSize: "11px",
                      color: "rgba(42,8,24,0.6)",
                    }}
                  >
                    {selectedSpecies.latinName}
                  </p>

                  {/* Category pills */}
                  <div className="mt-2.5">
                    <CategoryPills categories={selectedSpecies.categories} />
                  </div>

                  {/* Summary grid */}
                  <div className="grid grid-cols-2 gap-3 mt-5">
                    <SummaryRow label="Light" value={lightChoice || selectedSpecies.light} />
                    <SummaryRow label="Water" value={`Every ${selectedSpecies.wateringFrequencyDays}d`} />
                    <SummaryRow label="Humidity" value={selectedSpecies.humidity} />
                    <SummaryRow label="Temp" value={selectedSpecies.tempRange} />
                    <SummaryRow label="Soil" value={selectedSpecies.soilMix.split(" ").slice(0, 2).join(" ")} />
                    <SummaryRow
                      label="Pet Safe"
                      value={selectedSpecies.toxicToPets ? "Toxic" : "Safe"}
                      danger={selectedSpecies.toxicToPets}
                    />
                    <SummaryRow
                      label="Potting"
                      value={potting || selectedSpecies.potting}
                    />
                  </div>

                  {/* Starting condition */}
                  {condition && (
                    <div className="mt-4 pt-4" style={{ borderTop: "1px solid var(--unfurl-neutral)" }}>
                      <p
                        style={{
                          fontFamily: "var(--unfurl-font-mono)",
                          fontSize: "10px",
                          letterSpacing: "1.5px",
                          textTransform: "uppercase" as const,
                          color: "rgba(42,8,24,0.6)",
                        }}
                      >
                        Starting mood
                      </p>
                      <p
                        className="mt-1"
                        style={{
                          fontFamily: "var(--unfurl-font-display)",
                          fontSize: "16px",
                          fontWeight: 600,
                          color: "var(--unfurl-dark)",
                        }}
                      >
                        {conditionOptions.find((o) => o.key === condition)?.label}
                      </p>
                    </div>
                  )}

                  {/* Notes preview */}
                  {notes.trim() && (
                    <div className="mt-3 pt-3" style={{ borderTop: "1px solid var(--unfurl-neutral)" }}>
                      <p
                        style={{
                          fontFamily: "var(--unfurl-font-mono)",
                          fontSize: "10px",
                          letterSpacing: "1.5px",
                          textTransform: "uppercase" as const,
                          color: "rgba(42,8,24,0.6)",
                        }}
                      >
                        Notes
                      </p>
                      <p
                        className="mt-1"
                        style={{
                          fontFamily: "var(--unfurl-font-body)",
                          fontSize: "13px",
                          color: "rgba(42,8,24,0.6)",
                          lineHeight: 1.5,
                        }}
                      >
                        {notes}
                      </p>
                    </div>
                  )}

                  {/* Personality quote preview */}
                  {condition && (
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.3 }}
                      className="mt-4"
                      style={{
                        fontFamily: "var(--unfurl-font-mono)",
                        fontStyle: "italic",
                        fontSize: "13px",
                        color: "rgba(42,8,24,0.6)",
                        lineHeight: 1.5,
                      }}
                    >
                      &ldquo;{selectedSpecies.personalityQuotes[condition]}&rdquo;
                    </motion.p>
                  )}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom action bar */}
      <div className="px-5 pb-10 pt-4">
        {step === "summary" ? (
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={handleAddPlant}
            className="w-full py-3.5 rounded-full transition-transform"
            style={{
              backgroundColor: "var(--unfurl-hero)",
              color: "#FFFFFF",
              fontFamily: "var(--unfurl-font-body)",
              fontSize: "16px",
              fontWeight: 600,
            }}
          >
            Add to Collection
          </motion.button>
        ) : (
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={handleNext}
            disabled={!canAdvance()}
            className="w-full py-3.5 rounded-full transition-all"
            style={{
              backgroundColor: canAdvance()
                ? "var(--unfurl-hero)"
                : "rgba(42,8,24,0.08)",
              color: canAdvance() ? "#FFFFFF" : "rgba(42,8,24,0.25)",
              fontFamily: "var(--unfurl-font-body)",
              fontSize: "16px",
              fontWeight: 600,
              cursor: canAdvance() ? "pointer" : "not-allowed",
            }}
          >
            Continue
          </motion.button>
        )}
      </div>
    </div>
  );
}

// ── Sub-components ──

function StepHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="mb-5">
      <h2
        style={{
          fontFamily: "var(--unfurl-font-display)",
          fontSize: "26px",
          fontWeight: 600,
          color: "var(--unfurl-dark)",
          lineHeight: 1.1,
        }}
      >
        {title}
      </h2>
      <p
        className="mt-1.5"
        style={{
          fontFamily: "var(--unfurl-font-body)",
          fontSize: "14px",
          color: "rgba(42,8,24,0.6)",
          lineHeight: 1.5,
        }}
      >
        {subtitle}
      </p>
    </div>
  );
}

function InfoChip({ label }: { label: string }) {
  return (
    <span
      className="rounded-full px-2.5 py-0.5"
      style={{
        backgroundColor: "rgba(42,8,24,0.04)",
        fontFamily: "var(--unfurl-font-mono)",
        fontSize: "10px",
        color: "rgba(42,8,24,0.55)",
        letterSpacing: "0.5px",
      }}
    >
      {label}
    </span>
  );
}

function SummaryRow({
  label,
  value,
  danger,
}: {
  label: string;
  value: string;
  danger?: boolean;
}) {
  return (
    <div>
      <p
        style={{
          fontFamily: "var(--unfurl-font-mono)",
          fontSize: "10px",
          letterSpacing: "1.5px",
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
          color: danger ? "#B91C3A" : "var(--unfurl-dark)",
        }}
      >
        {value}
      </p>
    </div>
  );
}
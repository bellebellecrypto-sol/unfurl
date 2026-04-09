import React, { useState, useRef } from "react";
import { useNavigate } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { Search, Plus, LayoutGrid, List, Droplets, MapPin } from "lucide-react";
import { type Mood, moodConfig } from "./plantData";
import { MoodPill } from "./MoodPill";
import { BottomTabs } from "./BottomTabs";
import { usePlants } from "./PlantStore";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { PlantCareLabels } from "./PlantCareLabels";

// ── Plant images mapped by ID ──
const plantImages: Record<string, string> = {
  "1": "https://images.unsplash.com/photo-1643262201267-9bdda9da5f7b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb25zdGVyYSUyMHBsYW50JTIwZ3JlZW4lMjBsZWF2ZXN8ZW58MXx8fHwxNzcyNDA3Njk4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "2": "https://images.unsplash.com/photo-1608329857883-5998ebea6f76?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaWRkbGUlMjBsZWFmJTIwZmlnJTIwcGxhbnQlMjBpbmRvb3J8ZW58MXx8fHwxNzcyMzUwNTU4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "3": "https://images.unsplash.com/photo-1764249454220-ce25a9153805?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbmFrZSUyMHBsYW50JTIwc2Fuc2V2aWVyaWElMjBpbmRvb3J8ZW58MXx8fHwxNzcyMzUzOTA0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "4": "https://images.unsplash.com/photo-1704869727879-25ed3c235e7d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib3N0b24lMjBmZXJuJTIwaGFuZ2luZyUyMHBsYW50fGVufDF8fHx8MTc3MjM5MzUzMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "5": "https://images.unsplash.com/photo-1716816211542-5879810690be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3Rob3MlMjB2aW5lJTIwaG91c2VwbGFudHxlbnwxfHx8fDE3NzI0MDc2OTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "6": "https://images.unsplash.com/photo-1585056050515-17891e9ed508?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjZXJldXMlMjBjYWN0dXMlMjB0YWxsJTIwaW5kb29yfGVufDF8fHx8MTc3MjQwNzY5Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
};

// ── Plant locations (mock) ──
const plantLocations: Record<string, string> = {
  "1": "Living room",
  "2": "Living room",
  "3": "Bedroom shelf",
  "4": "Bathroom",
  "5": "Bookshelf",
  "6": "South window",
};

type MoodFilter = "all" | Mood;
type ViewMode = "grid" | "list";

const moodFilters: { key: MoodFilter; label: string }[] = [
  { key: "all", label: "All" },
  { key: "glowing", label: "Glowing" },
  { key: "settled", label: "Settled" },
  { key: "parched", label: "Parched" },
  { key: "dormant", label: "Dormant" },
];

export function MyPlantsScreen() {
  const navigate = useNavigate();
  const { plants } = usePlants();
  const [search, setSearch] = useState("");
  const [activeMood, setActiveMood] = useState<MoodFilter>("all");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const scrollRef = useRef<HTMLDivElement>(null);

  // ── Filtering ──
  const filtered = plants.filter((p) => {
    const q = search.toLowerCase();
    if (
      q &&
      !p.nickname.toLowerCase().includes(q) &&
      !p.species.toLowerCase().includes(q) &&
      !p.latinName.toLowerCase().includes(q)
    ) {
      return false;
    }
    if (activeMood !== "all" && p.mood !== activeMood) return false;
    return true;
  });

  return (
    <div
      className="min-h-screen max-w-[440px] mx-auto"
      style={{
        backgroundColor: "#F2EEE8",
        paddingTop: "54px",
        paddingBottom: "120px",
        WebkitOverflowScrolling: "touch",
      }}
    >
      {/* ─── 1. Header ─── */}
      <div className="px-5 pb-1 flex items-center justify-between">
        <motion.h1
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            fontFamily: "var(--unfurl-font-display)",
            fontSize: "28px",
            fontWeight: 600,
            color: "#2A0818",
            lineHeight: 1.1,
          }}
        >
          Plants
        </motion.h1>

        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          onClick={() => navigate("/add-plant")}
          className="flex items-center justify-center shrink-0 transition-transform active:scale-[0.92]"
          style={{
            width: 44,
            height: 44,
            borderRadius: "50px",
            backgroundColor: "#2A0818",
          }}
        >
          <Plus className="w-5 h-5" strokeWidth={2} style={{ color: "#F2EEE8" }} />
        </motion.button>
      </div>

      {/* ─── 2. Search Bar ─── */}
      <div className="px-5 mt-3">
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08 }}
          className="relative"
        >
          <Search
            className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none"
            strokeWidth={1.5}
            style={{ color: "rgba(42,8,24,0.3)" }}
          />
          <input
            type="text"
            placeholder="Search plants..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 outline-none transition-all"
            style={{
              borderRadius: "16px",
              backgroundColor: "#FFFFFF",
              border: "1px solid rgba(0,0,0,0.06)",
              color: "#2A0818",
              fontFamily: "var(--unfurl-font-body)",
              fontSize: "14px",
              minHeight: "44px",
              padding: "10px 16px 10px 40px",
            }}
          />
        </motion.div>
      </div>

      {/* ─── 3. Mood Filter Pills ─── */}
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.14 }}
        className="mt-3"
      >
        <div
          ref={scrollRef}
          className="flex gap-2 overflow-x-auto px-5 mood-scroll"
          style={{
            WebkitOverflowScrolling: "touch",
            scrollSnapType: "x mandatory",
            scrollbarWidth: "none",
            scrollPaddingLeft: "20px",
            scrollPaddingRight: "20px",
          }}
        >
          <style>{`
            .mood-scroll::-webkit-scrollbar { display: none; }
          `}</style>
          {moodFilters.map((f) => {
            const active = activeMood === f.key;
            return (
              <button
                key={f.key}
                onClick={() => setActiveMood(f.key)}
                className="shrink-0 transition-all"
                style={{
                  scrollSnapAlign: "start",
                  borderRadius: "50px",
                  padding: "10px 24px",
                  backgroundColor: active ? "#2A0818" : "transparent",
                  border: active ? "1px solid #2A0818" : "1px solid rgba(42,8,24,0.12)",
                  color: active ? "#F2EEE8" : "rgba(42,8,24,0.45)",
                  fontFamily: "var(--unfurl-font-mono)",
                  fontSize: "10px",
                  fontWeight: 500,
                  letterSpacing: "2px",
                  textTransform: "uppercase",
                }}
              >
                {f.label}
              </button>
            );
          })}
        </div>
      </motion.div>

      {/* ─── 4. View Toggle + Count ─── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="px-5 mt-4 flex items-center justify-between"
      >
        <p
          style={{
            fontFamily: "var(--unfurl-font-mono)",
            fontSize: "10px",
            fontWeight: 500,
            letterSpacing: "2px",
            textTransform: "uppercase",
            color: "rgba(42,8,24,0.6)",
          }}
        >
          {filtered.length} PLANT{filtered.length !== 1 ? "S" : ""}
        </p>

        <div className="flex items-center gap-1">
          <button
            onClick={() => setViewMode("grid")}
            className="flex items-center justify-center transition-colors"
            style={{
              width: 44,
              height: 44,
              borderRadius: "12px",
              backgroundColor:
                viewMode === "grid" ? "rgba(79,12,40,0.08)" : "transparent",
            }}
          >
            <LayoutGrid
              className="w-4 h-4"
              strokeWidth={1.5}
              style={{
                color:
                  viewMode === "grid" ? "#4F0C28" : "rgba(42,8,24,0.3)",
              }}
            />
          </button>
          <button
            onClick={() => setViewMode("list")}
            className="flex items-center justify-center transition-colors"
            style={{
              width: 44,
              height: 44,
              borderRadius: "12px",
              backgroundColor:
                viewMode === "list" ? "rgba(79,12,40,0.08)" : "transparent",
            }}
          >
            <List
              className="w-4 h-4"
              strokeWidth={1.5}
              style={{
                color:
                  viewMode === "list" ? "#4F0C28" : "rgba(42,8,24,0.3)",
              }}
            />
          </button>
        </div>
      </motion.div>

      {/* ─── 5. Plant Grid / List ─── */}
      <div className="px-5 mt-3">
        <AnimatePresence mode="popLayout">
          {filtered.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-20 text-center"
            >
              <p
                style={{
                  fontFamily: "var(--unfurl-font-body)",
                  fontSize: "14px",
                  color: "rgba(42,8,24,0.6)",
                }}
              >
                No plants match this filter
              </p>
            </motion.div>
          ) : viewMode === "grid" ? (
            <motion.div
              key="grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-2 gap-3"
            >
              {filtered.map((plant, i) => {
                const moodCfg = moodConfig[plant.mood];
                const isOverdue = plant.daysSinceWatered > plant.wateringFrequencyDays;
                const isDueSoon = plant.daysSinceWatered >= plant.wateringFrequencyDays - 1 && !isOverdue;

                return (
                  <motion.button
                    key={plant.id}
                    layout
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ delay: i * 0.04, duration: 0.3 }}
                    onClick={() => navigate(`/plant/${plant.id}`)}
                    className="overflow-hidden text-left transition-transform active:scale-[0.97] flex flex-col"
                    style={{
                      borderRadius: "16px",
                      backgroundColor: "#FFFFFF",
                      border: "1px solid rgba(0,0,0,0.06)",
                    }}
                  >
                    {/* Image with mood badge overlay */}
                    <div
                      className="w-full overflow-hidden relative"
                      style={{ aspectRatio: "1/1" }}
                    >
                      <ImageWithFallback
                        src={plantImages[plant.id] || plantImages["1"]}
                        alt={plant.nickname}
                        className="w-full h-full object-cover"
                      />
                      {/* Mood badge — top-left overlay */}
                      <div
                        className="absolute top-2.5 left-2.5 flex items-center gap-1 rounded-full px-2 py-0.5"
                        style={{
                          backgroundColor: moodCfg.bgFull,
                          backdropFilter: "blur(8px)",
                        }}
                      >
                        <span
                          className="rounded-full shrink-0"
                          style={{
                            width: "5px",
                            height: "5px",
                            backgroundColor: moodCfg.textOnBg,
                            opacity: 0.7,
                          }}
                        />
                        <span
                          style={{
                            fontFamily: "var(--unfurl-font-mono)",
                            fontSize: "10px",
                            fontWeight: 500,
                            letterSpacing: "1.5px",
                            textTransform: "uppercase" as const,
                            color: moodCfg.textOnBg,
                          }}
                        >
                          {moodCfg.label}
                        </span>
                      </div>

                      {/* Watering urgency indicator — top-right */}
                      {isOverdue && (
                        <div
                          className="absolute top-2.5 right-2.5 flex items-center gap-1 rounded-full px-2 py-0.5"
                          style={{ backgroundColor: "rgba(185,28,58,0.85)" }}
                        >
                          <Droplets className="w-2.5 h-2.5" strokeWidth={2} style={{ color: "#FFFFFF" }} />
                          <span
                            style={{
                              fontFamily: "var(--unfurl-font-mono)",
                              fontSize: "10px",
                              fontWeight: 500,
                              letterSpacing: "1px",
                              color: "#FFFFFF",
                            }}
                          >
                            {plant.daysSinceWatered}d
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Info */}
                    <div className="p-3 pt-2.5 flex flex-col flex-1">
                      <p
                        className="truncate"
                        style={{
                          fontFamily: "var(--unfurl-font-display)",
                          fontSize: "15px",
                          fontWeight: 600,
                          color: "#2A0818",
                          lineHeight: 1.2,
                        }}
                      >
                        {plant.nickname}
                      </p>
                      <p
                        className="truncate mt-0.5"
                        style={{
                          fontFamily: "var(--unfurl-font-body)",
                          fontSize: "12px",
                          fontStyle: "italic",
                          color: "rgba(42,8,24,0.6)",
                          lineHeight: 1.3,
                        }}
                      >
                        {plant.species}
                      </p>

                      {/* Metadata row — watered + location */}
                      <div className="flex items-center gap-1 mt-2">
                        <Droplets
                          className="w-3 h-3 shrink-0"
                          strokeWidth={1.5}
                          style={{
                            color: isOverdue
                              ? "#B91C3A"
                              : isDueSoon
                                ? "#5C3A2E"
                                : "rgba(42,8,24,0.45)",
                          }}
                        />
                        <span
                          className="truncate"
                          style={{
                            fontFamily: "var(--unfurl-font-mono)",
                            fontSize: "10px",
                            fontWeight: 500,
                            color: isOverdue ? "#B91C3A" : "rgba(42,8,24,0.6)",
                            letterSpacing: "1px",
                            textTransform: "uppercase" as const,
                          }}
                        >
                          {plant.daysSinceWatered}d ago
                        </span>
                        <span
                          style={{
                            color: "rgba(42,8,24,0.35)",
                            fontSize: "10px",
                            margin: "0 1px",
                          }}
                        >
                          ·
                        </span>
                        <MapPin
                          className="w-3 h-3 shrink-0"
                          strokeWidth={1.5}
                          style={{ color: "rgba(42,8,24,0.45)" }}
                        />
                        <span
                          className="truncate"
                          style={{
                            fontFamily: "var(--unfurl-font-mono)",
                            fontSize: "10px",
                            fontWeight: 500,
                            color: "rgba(42,8,24,0.6)",
                            letterSpacing: "1px",
                            textTransform: "uppercase" as const,
                          }}
                        >
                          {plantLocations[plant.id] || "Home"}
                        </span>
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </motion.div>
          ) : (
            <motion.div
              key="list"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-2"
            >
              {filtered.map((plant, i) => (
                <motion.button
                  key={plant.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: i * 0.04, duration: 0.25 }}
                  onClick={() => navigate(`/plant/${plant.id}`)}
                  className="w-full flex items-center gap-3 p-3.5 text-left transition-transform active:scale-[0.97]"
                  style={{
                    borderRadius: "16px",
                    backgroundColor: "#FFFFFF",
                    border: "1px solid rgba(0,0,0,0.06)",
                    minHeight: "72px",
                  }}
                >
                  {/* Thumbnail */}
                  <div className="w-14 h-14 overflow-hidden shrink-0" style={{ borderRadius: "12px" }}>
                    <ImageWithFallback
                      src={plantImages[plant.id] || plantImages["1"]}
                      alt={plant.nickname}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <p
                      className="truncate"
                      style={{
                        fontFamily: "var(--unfurl-font-display)",
                        fontSize: "16px",
                        fontWeight: 600,
                        color: "#2A0818",
                        lineHeight: 1.2,
                      }}
                    >
                      {plant.nickname}
                    </p>
                    <p
                      className="truncate mt-0.5"
                      style={{
                        fontFamily: "var(--unfurl-font-body)",
                        fontSize: "12px",
                        fontStyle: "italic",
                        color: "rgba(42,8,24,0.6)",
                      }}
                    >
                      {plant.species}
                    </p>
                    <div className="mt-1.5">
                      <PlantCareLabels
                        wateringFrequencyDays={plant.wateringFrequencyDays}
                        light={plant.light}
                        humidity={plant.humidity}
                        potting={plant.potting || "potted"}
                        toxicToPets={plant.toxicToPets}
                        variant="compact"
                      />
                    </div>
                  </div>

                  {/* Mood */}
                  <div className="shrink-0">
                    <MoodPill mood={plant.mood} />
                  </div>
                </motion.button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <BottomTabs />
    </div>
  );
}
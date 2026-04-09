import React, { useState } from "react";
import { useNavigate } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { Share2, Link2, Leaf } from "lucide-react";
import { BottomTabs } from "./BottomTabs";
import { MoodPill } from "./MoodPill";
import { usePlants } from "./PlantStore";
import { moodConfig } from "./plantData";

const mockGuestbook = [
  { id: "g1", name: "Luna", note: "Your Monstera is goals", timestamp: "2 days ago" },
  { id: "g2", name: "Jake", note: "Figgy will bounce back! Rooting for her.", timestamp: "5 days ago" },
  { id: "g3", name: "Maya", note: "That fern collection is incredible", timestamp: "1 week ago" },
];

export function JournalScreen() {
  const navigate = useNavigate();
  const { plants } = usePlants();
  const [showShareSheet, setShowShareSheet] = useState(false);
  const [copied, setCopied] = useState(false);
  const [allowGuestbook, setAllowGuestbook] = useState(true);

  const handleCopyLink = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="min-h-[100dvh] max-w-[440px] mx-auto"
      style={{
        backgroundColor: "#F2EEE8",
        paddingTop: "54px",
        paddingBottom: "120px",
        overscrollBehaviorY: "contain",
        WebkitOverflowScrolling: "touch",
      }}
    >
      {/* ─── Header ─── */}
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
          Greenhouse
        </motion.h1>
        <motion.button
          initial={{ opacity: 0, x: 8 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => setShowShareSheet(true)}
          className="w-10 h-10 rounded-full flex items-center justify-center
transition-transform active:scale-[0.95]"
          style={{ backgroundColor: "rgba(42,8,24,0.06)" }}
        >
          <Share2 className="w-4 h-4" strokeWidth={1.5} style={{ color: "#2A0818" }} />
        </motion.button>
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.05 }}
        className="px-5 mt-1"
        style={{
          fontFamily: "var(--unfurl-font-body)",
          fontStyle: "italic",
          fontSize: "14px",
          fontWeight: 400,
          color: "rgba(42,8,24,0.4)",
        }}
      >
        Your digital garden gallery
      </motion.p>

      {/* ─── Masonry Gallery ─── */}
      <div className="px-5 mt-6">
        <div className="flex gap-2">
          <div className="flex-1 flex flex-col gap-2">
            {plants.filter((_, i) => i % 2 === 0).map((plant, i) => (
              <GalleryCard key={plant.id} plant={plant} index={i} navigate={navigate} 
tall={i === 0} />
            ))}
          </div>
          <div className="flex-1 flex flex-col gap-2">
            {plants.filter((_, i) => i % 2 === 1).map((plant, i) => (
              <GalleryCard key={plant.id} plant={plant} index={i} navigate={navigate} 
tall={i === 1} />
            ))}
          </div>
        </div>
      </div>

      {/* ─── Guestbook ─── */}
      <div className="px-5 mt-10">
        <div className="flex items-center gap-2 mb-4">
          <div className="h-px flex-1" style={{ backgroundColor: "rgba(42,8,24,0.06)" }}
 />
          <span
            style={{
              fontFamily: "var(--unfurl-font-mono)",
              fontSize: "10px",
              fontWeight: 500,
              letterSpacing: "2px",
              textTransform: "uppercase" as const,
              color: "rgba(42,8,24,0.55)",
            }}
          >
            Guestbook
          </span>
          <div className="h-px flex-1" style={{ backgroundColor: "rgba(42,8,24,0.06)" }}
 />
        </div>

        <div className="space-y-3">
          {mockGuestbook.map((entry, i) => (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.06 }}
              className="p-3.5"
              style={{
                borderRadius: "16px",
                backgroundColor: "#F2EEE8",
                border: "1px solid rgba(0,0,0,0.06)",
              }}
            >
              <div className="flex items-center justify-between mb-1.5">
                <p style={{
                  fontFamily: "var(--unfurl-font-body)",
                  fontSize: "14px",
                  fontWeight: 600,
                  color: "#2A0818",
                }}>
                  {entry.name}
                </p>
                <span style={{
                  fontFamily: "var(--unfurl-font-mono)",
                  fontSize: "10px",
                  fontWeight: 500,
                  letterSpacing: "2px",
                  textTransform: "uppercase" as const,
                  color: "rgba(42,8,24,0.55)",
                }}>
                  {entry.timestamp}
                </span>
              </div>
              <p style={{
                fontFamily: "var(--unfurl-font-body)",
                fontStyle: "italic",
                fontSize: "13px",
                fontWeight: 400,
                color: "rgba(42,8,24,0.55)",
                lineHeight: 1.5,
              }}>
                {entry.note}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ─── Plant Pals card ─── */}
      <div className="px-5 mt-8">
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          onClick={() => navigate("/plant-pals")}
          className="w-full p-4 text-left transition-transform active:scale-[0.97]"
          style={{
            borderRadius: "16px",
            backgroundColor: "rgba(79,12,40,0.06)",
            border: "1px solid rgba(0,0,0,0.06)",
          }}
        >
          <div className="flex items-center gap-3">
            <Leaf className="w-5 h-5" style={{ color: "#BAD797" }} />
            <div>
              <p style={{
                fontFamily: "var(--unfurl-font-body)",
                fontSize: "14px",
                fontWeight: 600,
                color: "#2A0818",
              }}>
                2 friends had plant moments today
              </p>
              <p className="mt-0.5" style={{
                fontFamily: "var(--unfurl-font-mono)",
                fontSize: "10px",
                fontWeight: 500,
                letterSpacing: "2px",
                textTransform: "uppercase" as const,
                color: "#4F0C28",
              }}>
                View Plant Pals
              </p>
            </div>
          </div>
        </motion.button>
      </div>

      <div className="h-8" />
      <BottomTabs />

      {/* ─── Share Bottom Sheet ─── */}
      <AnimatePresence>
        {showShareSheet && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end justify-center"
            style={{ backgroundColor: "rgba(42,8,24,0.3)" }}
            onClick={() => setShowShareSheet(false)}
          >
            <motion.div
              initial={{ y: 300, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 300, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[440px]"
              style={{
                borderRadius: "16px 16px 0 0",
                backgroundColor: "#F2EEE8",
                padding: "24px 24px 48px",
              }}
            >
              <div className="w-9 h-1.5 rounded-full mx-auto mb-6" style={{ 
backgroundColor: "rgba(42,8,24,0.12)" }} />

              <h3 style={{
                fontFamily: "var(--unfurl-font-display)",
                fontSize: "20px",
                fontWeight: 600,
                color: "#2A0818",
                marginBottom: "16px",
              }}>
                Share Greenhouse
              </h3>

              <div
                className="flex items-center gap-3 p-3.5 mb-4"
                style={{
                  borderRadius: "12px",
                  backgroundColor: "rgba(42,8,24,0.04)",
                  border: "1px solid rgba(0,0,0,0.06)",
                }}
              >
                <Link2 className="w-4 h-4 shrink-0" strokeWidth={1.5} style={{ color: 
"rgba(42,8,24,0.35)" }} />
                <span
                  className="flex-1 truncate"
                  style={{
                    fontFamily: "var(--unfurl-font-mono)",
                    fontSize: "11px",
                    fontWeight: 400,
                    color: "rgba(42,8,24,0.5)",
                  }}
                >
                  unfurl.app/greenhouse/belle-23x
                </span>
              </div>

              <button
                onClick={handleCopyLink}
                className="w-full transition-transform active:scale-[0.97]"
                style={{
                  borderRadius: "50px",
                  padding: "12px 24px",
                  backgroundColor: "#2A0818",
                  color: "#F2EEE8",
                  fontFamily: "var(--unfurl-font-body)",
                  fontSize: "14px",
                  fontWeight: 600,
                }}
              >
                {copied ? "Copied!" : "Copy Link"}
              </button>

              <div className="flex items-center justify-between mt-5">
                <span style={{
                  fontFamily: "var(--unfurl-font-body)",
                  fontSize: "14px",
                  fontWeight: 500,
                  color: "#2A0818",
                }}>
                  Allow guestbook notes
                </span>
                <button
                  onClick={() => setAllowGuestbook(!allowGuestbook)}
                  className="w-11 h-6 rounded-full p-0.5 transition-all"
                  style={{ backgroundColor: allowGuestbook ? "#4F0C28" :
"rgba(42,8,24,0.12)" }}
                >
                  <motion.div
                    animate={{ x: allowGuestbook ? 20 : 0 }}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    className="w-5 h-5 rounded-full"
                    style={{ backgroundColor: "#F2EEE8" }}
                  />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function GalleryCard({
  plant,
  index,
  navigate,
  tall,
}: {
  plant: any;
  index: number;
  navigate: (path: string) => void;
  tall: boolean;
}) {
  const mood = moodConfig[plant.mood];
  const quote = plant.personalityQuotes[plant.mood];
  const displayQuote = quote.length > 60 ? quote.slice(0, 57) + "\u2026" : quote;

  return (
    <motion.button
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.12 + index * 0.06 }}
      onClick={() => navigate(`/plant/${plant.id}`)}
      className="w-full text-left transition-transform active:scale-[0.97]"
      style={{
        borderRadius: "14px",
        backgroundColor: "#F2EEE8",
        border: `1px solid rgba(0,0,0,0.06)`,
        borderLeftWidth: "4px",
        borderLeftColor: mood.color,
        padding: "12px",
        minHeight: tall ? "180px" : undefined,
      }}
    >
      <p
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

      <div className="mt-2">
        <MoodPill mood={plant.mood} />
      </div>

      <p
        className="mt-2.5"
        style={{
          fontFamily: "var(--unfurl-font-body)",
          fontStyle: "italic",
          fontSize: "12px",
          fontWeight: 400,
          color: "rgba(42,8,24,0.4)",
          lineHeight: 1.5,
        }}
      >
        &ldquo;{displayQuote}&rdquo;
      </p>
    </motion.button>
  );
}
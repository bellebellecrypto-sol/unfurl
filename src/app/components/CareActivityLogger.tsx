import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  X,
  Droplets, 
  Sprout, 
  Wind, 
  RotateCcw, 
  Eye, 
  Scissors, 
  Sparkles,
  TreeDeciduous,
  Blend,
  Check
} from "lucide-react";
import type { CareActionType } from "./plantData";

const actionOptions: { type: CareActionType; icon: React.ElementType; color: string; desc: string }[] = [
  { type: "Water", icon: Droplets, color: "#4F0C28", desc: "Soak the soil" },
  { type: "Fertilize", icon: Sprout, color: "#BAD797", desc: "Add nutrients" },
  { type: "Mist", icon: Wind, color: "#A3B4D4", desc: "Humidity boost" },
  { type: "Rotate", icon: RotateCcw, color: "#5C3A2E", desc: "Even sunlight" },
  { type: "Observe", icon: Eye, color: "#2A0818", desc: "Visual check" },
  { type: "Trim", icon: Scissors, color: "#B91C3A", desc: "Remove dead bits" },
  { type: "Dust", icon: Sparkles, color: "#F2EEE8", desc: "Clean leaves" },
  { type: "Repot", icon: TreeDeciduous, color: "#4F0C28", desc: "New container" },
  { type: "Prune", icon: Blend, color: "#5C3A2E", desc: "Strategic cuts" },
];

interface CareActivityLoggerProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (actions: CareActionType[], note: string) => void;
  plantNickname: string;
}

export function CareActivityLogger({ 
  isOpen, 
  onClose, 
  onSubmit,
  plantNickname 
}: CareActivityLoggerProps) {
  const [selectedActions, setSelectedActions] = useState<Set<CareActionType>>(new Set());
  const [note, setNote] = useState("");

  const handleToggleAction = (action: CareActionType) => {
    const newSet = new Set(selectedActions);
    if (newSet.has(action)) {
      newSet.delete(action);
    } else {
      newSet.add(action);
    }
    setSelectedActions(newSet);
  };

  const handleSubmit = () => {
    if (selectedActions.size === 0) return;
    onSubmit(Array.from(selectedActions), note);
    // Reset state
    setSelectedActions(new Set());
    setNote("");
    onClose();
  };

  const handleClose = () => {
    setSelectedActions(new Set());
    setNote("");
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 z-50"
            style={{ backgroundColor: "rgba(42,8,24,0.4)" }}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed inset-x-4 bottom-4 z-50 max-w-xl mx-auto"
            style={{
              backgroundColor: "#F2EEE8",
              borderRadius: "24px",
              maxHeight: "85vh",
              overflowY: "auto",
            }}
          >
            {/* Header */}
            <div 
              className="sticky top-0 z-10 p-4 flex items-center justify-between"
              style={{ 
                backgroundColor: "#F2EEE8",
                borderBottom: "1px solid rgba(42,8,24,0.1)"
              }}
            >
              <div>
                <h2
                  style={{
                    fontFamily: "var(--unfurl-font-sans)",
                    fontSize: "20px",
                    fontWeight: 700,
                    color: "#2A0818",
                  }}
                >
                  Log Care Activity
                </h2>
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
                  {plantNickname}
                </p>
              </div>
              <button
                onClick={handleClose}
                className="w-8 h-8 rounded-full flex items-center justify-center"
                style={{ backgroundColor: "rgba(42,8,24,0.08)" }}
              >
                <X className="w-4 h-4" style={{ color: "#2A0818" }} strokeWidth={2} />
              </button>
            </div>

            {/* Content */}
            <div className="p-4 space-y-4">
              {/* Action selector */}
              <div>
                <p
                  style={{
                    fontFamily: "var(--unfurl-font-mono)",
                    fontSize: "10px",
                    fontWeight: 500,
                    letterSpacing: "1.5px",
                    textTransform: "uppercase",
                    color: "rgba(42,8,24,0.6)",
                    marginBottom: "12px",
                  }}
                >
                  Select Actions
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {actionOptions.map((opt) => {
                    const Icon = opt.icon;
                    const isSelected = selectedActions.has(opt.type);
                    return (
                      <button
                        key={opt.type}
                        onClick={() => handleToggleAction(opt.type)}
                        className="relative p-3 rounded-2xl flex flex-col items-center gap-2 transition-all"
                        style={{
                          backgroundColor: isSelected 
                            ? `${opt.color}15` 
                            : "rgba(42,8,24,0.04)",
                          border: isSelected 
                            ? `2px solid ${opt.color}` 
                            : "2px solid transparent",
                        }}
                      >
                        {isSelected && (
                          <div
                            className="absolute top-1 right-1 w-5 h-5 rounded-full flex items-center justify-center"
                            style={{ backgroundColor: opt.color }}
                          >
                            <Check className="w-3 h-3" style={{ color: "#FFFFFF" }} strokeWidth={3} />
                          </div>
                        )}
                        <Icon
                          className="w-6 h-6"
                          style={{ color: isSelected ? opt.color : "rgba(42,8,24,0.4)" }}
                          strokeWidth={1.5}
                        />
                        <div className="text-center">
                          <p
                            style={{
                              fontFamily: "var(--unfurl-font-sans)",
                              fontSize: "12px",
                              fontWeight: 600,
                              color: isSelected ? opt.color : "#2A0818",
                            }}
                          >
                            {opt.type}
                          </p>
                          <p
                            style={{
                              fontFamily: "var(--unfurl-font-mono)",
                              fontSize: "9px",
                              letterSpacing: "0.5px",
                              color: "rgba(42,8,24,0.55)",
                              marginTop: "2px",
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

              {/* Note textarea */}
              <div>
                <p
                  style={{
                    fontFamily: "var(--unfurl-font-mono)",
                    fontSize: "10px",
                    fontWeight: 500,
                    letterSpacing: "1.5px",
                    textTransform: "uppercase",
                    color: "rgba(42,8,24,0.6)",
                    marginBottom: "12px",
                  }}
                >
                  Notes (optional)
                </p>
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Any observations or details..."
                  rows={3}
                  className="w-full p-3 rounded-2xl resize-none"
                  style={{
                    fontFamily: "var(--unfurl-font-sans)",
                    fontSize: "14px",
                    lineHeight: "1.5",
                    backgroundColor: "rgba(42,8,24,0.04)",
                    border: "1.5px solid rgba(42,8,24,0.1)",
                    color: "#2A0818",
                    outline: "none",
                  }}
                />
              </div>

              {/* Submit button */}
              <button
                onClick={handleSubmit}
                disabled={selectedActions.size === 0}
                className="w-full py-4 rounded-2xl transition-opacity"
                style={{
                  backgroundColor: selectedActions.size > 0 ? "#4F0C28" : "rgba(42,8,24,0.2)",
                  opacity: selectedActions.size > 0 ? 1 : 0.5,
                  cursor: selectedActions.size > 0 ? "pointer" : "not-allowed",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--unfurl-font-sans)",
                    fontSize: "16px",
                    fontWeight: 700,
                    color: "#FFFFFF",
                  }}
                >
                  Log Care Activity
                  {selectedActions.size > 0 && ` (${selectedActions.size})`}
                </span>
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

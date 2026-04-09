import React from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { ArrowLeft, Sprout } from "lucide-react";

export function NotFoundScreen() {
  const navigate = useNavigate();

  return (
    <div
      className="min-h-screen max-w-[440px] mx-auto flex flex-col items-center justify-center px-6"
      style={{ backgroundColor: "#F2EEE8" }}
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
        className="w-20 h-20 rounded-2xl flex items-center justify-center mb-6"
        style={{ backgroundColor: "rgba(79,12,40,0.08)" }}
      >
        <Sprout className="w-10 h-10" strokeWidth={1.5} style={{ color: "#4F0C28" }} />
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        style={{
          fontFamily: "var(--unfurl-font-display)",
          fontSize: "24px",
          fontWeight: 600,
          color: "#2A0818",
          lineHeight: 1.1,
          textAlign: "center",
        }}
      >
        Nothing planted here
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        className="mt-2 text-center max-w-xs"
        style={{
          fontFamily: "var(--unfurl-font-body)",
          fontStyle: "italic",
          fontSize: "14px",
          fontWeight: 400,
          color: "rgba(42,8,24,0.4)",
          lineHeight: 1.6,
        }}
      >
        This page doesn't exist — but your garden does.
      </motion.p>

      <motion.button
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        onClick={() => navigate("/home")}
        className="mt-6 flex items-center gap-2 transition-transform active:scale-[0.97]"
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
        <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
        Back to Home
      </motion.button>
    </div>
  );
}

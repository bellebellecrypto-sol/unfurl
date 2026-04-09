import React from "react";
import { motion } from "motion/react";
import { BottomTabs } from "./BottomTabs";

const screens: Record<string, { title: string; subtitle: string }> = {
  journal: {
    title: "Journal",
    subtitle: "Your tend log, growth photos, and unfurl moments.",
  },
  me: {
    title: "Me",
    subtitle: "Settings, preferences, and your profile.",
  },
};

export function PlaceholderScreen({ screen }: { screen: string }) {
  const config = screens[screen] || screens["journal"];

  return (
    <div
      className="min-h-screen max-w-md mx-auto pb-24 flex flex-col items-center justify-center px-6"
      style={{ backgroundColor: "var(--unfurl-surface)" }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center text-center"
      >
        <h2 style={{ color: "var(--unfurl-dark)" }}>{config.title}</h2>
        <p
          className="mt-2"
          style={{
            fontFamily: "var(--unfurl-font-body)",
            fontSize: "14px",
            color: "rgba(42,8,24,0.45)",
          }}
        >
          {config.subtitle}
        </p>
        <p
          className="mt-4"
          style={{
            fontFamily: "var(--unfurl-font-mono)",
            fontSize: "10px",
            fontWeight: 500,
            letterSpacing: "1.5px",
            textTransform: "uppercase" as const,
            color: "rgba(42,8,24,0.2)",
          }}
        >
          Coming soon
        </p>
      </motion.div>
      <BottomTabs />
    </div>
  );
}

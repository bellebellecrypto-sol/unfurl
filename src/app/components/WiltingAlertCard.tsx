import React from "react";

interface WiltingAlertCardProps {
  plantName?: string;
  quote?: string;
  onTendNow?: () => void;
}

export function WiltingAlertCard({
  plantName = "Fern",
  quote = "I'm wilting here... could use some attention.",
  onTendNow,
}: WiltingAlertCardProps) {
  return (
    <div
      className="rounded-3xl p-6 flex flex-col gap-4"
      style={{
        backgroundColor: "var(--unfurl-cherry)", // #B91C3A
        minHeight: "240px",
      }}
    >
      {/* Label */}
      <div
        style={{
          fontFamily: "var(--unfurl-font-mono)",
          fontSize: "10px",
          fontWeight: 500,
          letterSpacing: "2px",
          textTransform: "uppercase",
          color: "rgba(255, 255, 255, 0.6)",
        }}
      >
        Wilting
      </div>

      {/* Title */}
      <h2
        style={{
          fontFamily: "var(--unfurl-font-display)",
          fontSize: "24px",
          fontWeight: 700,
          lineHeight: 1.1,
          color: "#FFFFFF",
        }}
      >
        {plantName} needs you
      </h2>

      {/* Quote */}
      <p
        style={{
          fontFamily: "var(--unfurl-font-body)",
          fontSize: "16px",
          fontWeight: 400,
          lineHeight: 1.6,
          fontStyle: "italic",
          color: "rgba(255, 255, 255, 0.6)",
          flex: 1,
        }}
      >
        "{quote}"
      </p>

      {/* CTA Button - Solid white pill */}
      <button
        onClick={onTendNow}
        className="rounded-full px-6 py-3 transition-all active:scale-95"
        style={{
          backgroundColor: "#FFFFFF",
          color: "var(--unfurl-dark)", // #2A0818
          fontFamily: "var(--unfurl-font-body)",
          fontSize: "14px",
          fontWeight: 600,
          lineHeight: 1.5,
          width: "100%",
          textAlign: "center",
        }}
      >
        Tend Now →
      </button>
    </div>
  );
}

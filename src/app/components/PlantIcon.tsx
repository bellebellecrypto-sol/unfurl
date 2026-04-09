import React from "react";

export function PlantIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Pot */}
      <path
        d="M40 82 H80 L74 108 H46 Z"
        fill="#5C3A2E"
        stroke="#2A0818"
        strokeWidth="1.5"
      />
      <path
        d="M36 76 H84 V82 H36 Z"
        fill="#5C3A2E"
        rx="3"
        stroke="#2A0818"
        strokeWidth="1"
      />
      {/* Soil */}
      <ellipse cx="60" cy="82" rx="20" ry="3" fill="#2A0818" opacity="0.3" />
      {/* Main stem */}
      <path
        d="M60 80 Q60 60 60 45"
        stroke="#BAD797"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* Left leaf */}
      <path
        d="M60 65 Q40 50 35 30 Q55 35 60 55"
        fill="#BAD797"
        stroke="#2A0818"
        strokeWidth="1"
        opacity="0.9"
      />
      <path
        d="M60 62 Q48 48 38 33"
        stroke="#2A0818"
        strokeWidth="0.8"
        opacity="0.3"
        fill="none"
      />
      {/* Right leaf */}
      <path
        d="M60 55 Q80 40 85 20 Q65 25 60 45"
        fill="#BAD797"
        stroke="#2A0818"
        strokeWidth="1"
      />
      <path
        d="M60 52 Q72 38 82 23"
        stroke="#2A0818"
        strokeWidth="0.8"
        opacity="0.3"
        fill="none"
      />
      {/* Small left leaf */}
      <path
        d="M60 72 Q48 65 42 52 Q55 58 60 68"
        fill="#BAD797"
        stroke="#2A0818"
        strokeWidth="0.8"
        opacity="0.7"
      />
      {/* Water drop */}
      <path
        d="M28 44 Q28 38 32 34 Q36 38 36 44 Q36 48 32 48 Q28 48 28 44 Z"
        fill="#A3B4D4"
        opacity="0.7"
      />
    </svg>
  );
}

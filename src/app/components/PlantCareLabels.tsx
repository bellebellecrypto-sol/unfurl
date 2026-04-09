import React from "react";
import {
  Droplets,
  Sun,
  Flower2,
  Wind,
  PawPrint,
} from "lucide-react";
import type { Potting } from "./plantData";
import { getWateringLevel, getHumidityLevel } from "./plantData";

interface PlantCareLabelsProps {
  wateringFrequencyDays: number;
  light: string;
  humidity: string;
  potting: Potting;
  toxicToPets: boolean;
  /** "compact" = small inline pills (for cards), "full" = larger pills with descriptions */
  variant?: "compact" | "full";
}

const pottingLabels: Record<Potting, string> = {
  potted: "Potted",
  garden: "Garden",
  either: "Pot or Garden",
};

const pottingColors: Record<Potting, { bg: string; text: string }> = {
  potted: { bg: "rgba(79,12,40,0.07)", text: "#4F0C28" },
  garden: { bg: "rgba(186,215,151,0.18)", text: "#3D5A1E" },
  either: { bg: "rgba(92,58,46,0.07)", text: "#5C3A2E" },
};

export function PlantCareLabels({
  wateringFrequencyDays,
  light,
  humidity,
  potting,
  toxicToPets,
  variant = "full",
}: PlantCareLabelsProps) {
  const watering = getWateringLevel(wateringFrequencyDays);
  const humidityLevel = getHumidityLevel(humidity);
  const petSafe = !toxicToPets;
  const pottingColor = pottingColors[potting];

  if (variant === "compact") {
    return (
      <div className="flex flex-wrap gap-1.5">
        <CompactPill icon={Droplets} label={watering.desc} />
        <CompactPill icon={Sun} label={light.replace("to ", "–")} />
        <CompactPill icon={Wind} label={humidityLevel + " humidity"} />
        <CompactPill
          icon={Flower2}
          label={pottingLabels[potting]}
          bg={pottingColor.bg}
          color={pottingColor.text}
        />
        <CompactPill
          icon={PawPrint}
          label={petSafe ? "Pet safe" : "Toxic"}
          bg={petSafe ? "rgba(186,215,151,0.15)" : "rgba(185,28,58,0.07)"}
          color={petSafe ? "#3D5A1E" : "#B91C3A"}
        />
      </div>
    );
  }

  // Full variant — larger pills with icon + label + value
  const items = [
    {
      icon: Droplets,
      label: "Watering",
      value: `${watering.label} (${watering.desc})`,
      bg: "rgba(42,8,24,0.04)",
      color: "#4F0C28",
    },
    {
      icon: Sun,
      label: "Sunlight",
      value: light,
      bg: "rgba(42,8,24,0.04)",
      color: "#4F0C28",
    },
    {
      icon: Flower2,
      label: "Potting",
      value: pottingLabels[potting],
      bg: pottingColor.bg,
      color: pottingColor.text,
    },
    {
      icon: Wind,
      label: "Humidity",
      value: `${humidityLevel} (${humidity})`,
      bg: "rgba(42,8,24,0.04)",
      color: "#4F0C28",
    },
    {
      icon: PawPrint,
      label: "Pet Safety",
      value: petSafe ? "Pet friendly" : "Toxic to pets",
      bg: petSafe ? "rgba(186,215,151,0.15)" : "rgba(185,28,58,0.07)",
      color: petSafe ? "#3D5A1E" : "#B91C3A",
    },
  ];

  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => (
        <div
          key={item.label}
          className="flex items-center gap-2 rounded-full px-3 py-2"
          style={{ backgroundColor: item.bg }}
        >
          <item.icon
            className="w-3.5 h-3.5 shrink-0"
            strokeWidth={1.5}
            style={{ color: item.color, opacity: 0.7 }}
          />
          <div className="flex items-baseline gap-1.5">
            <span
              style={{
                fontFamily: "var(--unfurl-font-mono)",
                fontSize: "10px",
                fontWeight: 500,
                letterSpacing: "1.5px",
                textTransform: "uppercase" as const,
                color: "rgba(42,8,24,0.6)",
              }}
            >
              {item.label}
            </span>
            <span
              style={{
                fontFamily: "var(--unfurl-font-body)",
                fontSize: "12px",
                fontWeight: 600,
                color: item.color,
              }}
            >
              {item.value}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

function CompactPill({
  icon: Icon,
  label,
  bg = "rgba(42,8,24,0.04)",
  color = "rgba(42,8,24,0.55)",
}: {
  icon: React.ElementType;
  label: string;
  bg?: string;
  color?: string;
}) {
  return (
    <span
      className="inline-flex items-center gap-1 rounded-full px-2 py-0.5"
      style={{ backgroundColor: bg }}
    >
      <Icon
        className="w-2.5 h-2.5 shrink-0"
        strokeWidth={1.5}
        style={{ color, opacity: 0.7 }}
      />
      <span
        style={{
          fontFamily: "var(--unfurl-font-mono)",
          fontSize: "10px",
          fontWeight: 500,
          letterSpacing: "0.5px",
          color,
        }}
      >
        {label}
      </span>
    </span>
  );
}
---
Unfurl — plantData.ts moodConfig & categoryConfig (Fever Dream palette ✓ LOCKED)

Reference for the mood and category color configs used in
src/app/components/plantData.ts. All colors use the Fever Dream palette.

---

export const moodConfig: Record<
  Mood,
  { color: string; bg: string; bgFull: string; label: string; textOnBg: string }
> = {
  glowing: {
    color: "#A23DE8",
    bg: "rgba(162,61,232,0.08)",
    bgFull: "#A23DE8",
    label: "Glowing",
    textOnBg: "#FFFFFF",
  },
  settled: {
    color: "#2895A8",
    bg: "rgba(40,149,168,0.10)",
    bgFull: "#2895A8",
    label: "Settled",
    textOnBg: "#FFFFFF",
  },
  parched: {
    color: "#F0C858",
    bg: "rgba(240,200,88,0.10)",
    bgFull: "#F0C858",
    label: "Parched",
    textOnBg: "#1E1A16",
  },
  wilting: {
    color: "#E84890",
    bg: "rgba(232,72,144,0.08)",
    bgFull: "#E84890",
    label: "Wilting",
    textOnBg: "#FFFFFF",
  },
  dormant: {
    color: "#1E1A16",
    bg: "rgba(30,26,22,0.06)",
    bgFull: "#1E1A16",
    label: "Dormant",
    textOnBg: "#FFFFFF",
  },
};

export const categoryConfig: Record<
  PlantCategory,
  { dot: string; bg: string; text: string; label: string }
> = {
  tropical: {
    dot: "#A23DE8",
    bg: "rgba(162,61,232,0.08)",
    text: "#A23DE8",
    label: "Tropical",
  },
  succulent: {
    dot: "#B8FF4A",
    bg: "rgba(184,255,74,0.10)",
    text: "#1E1A16",
    label: "Succulent",
  },
  fern: {
    dot: "#2895A8",
    bg: "rgba(40,149,168,0.10)",
    text: "#1E1A16",
    label: "Fern",
  },
  tree: {
    dot: "#F0C858",
    bg: "rgba(240,200,88,0.08)",
    text: "#1E1A16",
    label: "Tree",
  },
  vine: {
    dot: "#E84890",
    bg: "rgba(232,72,144,0.06)",
    text: "#E84890",
    label: "Vine",
  },
  rosette: {
    dot: "#1E1A16",
    bg: "rgba(30,26,22,0.06)",
    text: "#1E1A16",
    label: "Rosette",
  },
};

---

HomeScreen reference — Fever Dream palette (uses same colors as live code)

Palette mapping for hardcoded colors in component files:

  Grape Soda  #A23DE8  — hero brand, primary actions, progress bars, heatmap active
  Acid Lime   #B8FF4A  — secondary CTA, celebrate text, XP, completed tasks
  Flamingo    #E84890  — destructive/wilting
  Deep Teal   #2895A8  — accent-1, settled mood
  Honey       #F0C858  — accent-2, bonus challenges, parched mood
  Oat Milk    #F8F3E8  — surface backgrounds, light text on dark
  Tar         #1E1A16  — dark backgrounds, foreground text
  Neutral     #E8E2D8  — muted/borders

  rgba patterns use the same RGB channels:
    rgba(162,61,232,...)   Grape Soda
    rgba(184,255,74,...)   Acid Lime
    rgba(232,72,144,...)   Flamingo
    rgba(40,149,168,...)   Deep Teal
    rgba(240,200,88,...)   Honey
    rgba(248,243,232,...)  Oat Milk
    rgba(30,26,22,...)     Tar

---

export type Mood = "glowing" | "settled" | "parched" | "wilting" | "dormant";           

export type Potting = "potted" | "garden" | "either";

export type CareActionType = 
  | "Water" 
  | "Fertilize" 
  | "Mist" 
  | "Rotate" 
  | "Observe" 
  | "Trim" 
  | "Dust" 
  | "Repot" 
  | "Prune";
                                                                                          
  export type PlantCategory =
    | "tropical"
    | "succulent"
    | "fern"
    | "tree"
    | "vine"
    | "rosette";

  export interface TendLogEntry {
    id: string;
    plantId: string;
    plantNickname: string;
    action: CareActionType;
    note: string;
    date: string;
    timestamp: number;
  }

  export interface UnfurlMoment {
    id: string;
    plantId: string;
    plantNickname: string;
    title: string;
    content: string;
    trigger: string;
    date: string;
    timestamp: number;
  }

  export interface PlantEntry {
    id: string;
    nickname: string;
    species: string;
    latinName: string;
    personality: string;
    mood: Mood;
    categories: PlantCategory[];
    daysSinceWatered: number;
    lastWateredDate: string;
    lastFertilizedDate?: string;
    lastRepottedDate?: string;
    wateringFrequencyDays: number;
    fertilizingFrequencyDays?: number;
    light: string;
    humidity: string;
    potting: Potting;
    tempRange: string;
    soilMix: string;
    toxicToPets: boolean;
    notes: string;
    personalityQuotes: Record<Mood, string>;
    tendLog?: TendLogEntry[];
    unfurlMoments?: UnfurlMoment[];
  }

  // ── Mood config — Plum & Matcha palette ✓ LOCKED ──
  export const moodConfig: Record<
    Mood,
    { color: string; bg: string; bgFull: string; label: string; textOnBg: string }
  > = {
    glowing: {
      color: "#4F0C28",
      bg: "rgba(79,12,40,0.08)",
      bgFull: "#4F0C28",
      label: "Glowing",
      textOnBg: "#FFFFFF",
    },
    settled: {
      color: "#5C3A2E",
      bg: "rgba(186,215,151,0.12)",
      bgFull: "#BAD797",
      label: "Settled",
      textOnBg: "#2A0818",
    },
    parched: {
      color: "#5C3A2E",
      bg: "rgba(92,58,46,0.08)",
      bgFull: "#5C3A2E",
      label: "Parched",
      textOnBg: "#FFFFFF",
    },
    wilting: {
      color: "#B91C3A",
      bg: "rgba(185,28,58,0.08)",
      bgFull: "#B91C3A",
      label: "Wilting",
      textOnBg: "#FFFFFF",
    },
    dormant: {
      color: "#A3B4D4",
      bg: "rgba(163,180,212,0.10)",
      bgFull: "#A3B4D4",
      label: "Dormant",
      textOnBg: "#2A0818",
    },
  };

  // ── Category config — Plum & Matcha palette ✓ LOCKED ──
  export const categoryConfig: Record<
    PlantCategory,
    { dot: string; bg: string; text: string; label: string }
  > = {
    tropical: { dot: "#4F0C28", bg: "rgba(79,12,40,0.08)",      text: "#4F0C28", label:
  "Tropical"  },
    succulent: { dot: "#BAD797", bg: "rgba(186,215,151,0.10)",  text: "#5C3A2E", label:
  "Succulent" },
    fern:      { dot: "#A3B4D4", bg: "rgba(163,180,212,0.10)",  text: "#5C3A2E", label:
  "Fern"      },
    tree:      { dot: "#5C3A2E", bg: "rgba(92,58,46,0.08)",     text: "#5C3A2E", label:
  "Tree"      },
    vine:      { dot: "#B91C3A", bg: "rgba(185,28,58,0.06)",    text: "#B91C3A", label:
  "Vine"      },
    rosette:   { dot: "#2A0818", bg: "rgba(42,8,24,0.06)",      text: "#2A0818", label:
  "Rosette"   },
  };

  // ── Helper: derive watering level from frequency ──
  export function getWateringLevel(frequencyDays: number): { label: string; desc: string } {
    if (frequencyDays <= 4) return { label: "Frequent", desc: `Every ${frequencyDays}d` };
    if (frequencyDays <= 10) return { label: "Moderate", desc: `Every ${frequencyDays}d` };
    return { label: "Low", desc: `Every ${frequencyDays}d` };
  }

  // ── Helper: derive humidity preference label ──
  export function getHumidityLevel(humidity: string): string {
    const match = humidity.match(/(\d+)/);
    if (!match) return "Average";
    const low = parseInt(match[1], 10);
    if (low >= 60) return "High";
    if (low >= 40) return "Average";
    return "Low";
  }

  // ── Seed data ──
  export const plants: PlantEntry[] = [
    {
      id: "1",
      nickname: "Monty",
      species: "Monstera",
      latinName: "Monstera deliciosa",
      personality: "dramatic-diva",
      mood: "glowing",
      categories: ["tropical", "vine"],
      daysSinceWatered: 2,
      lastWateredDate: "Feb 26, 2026",
      wateringFrequencyDays: 7,
      light: "Bright indirect",
      humidity: "60-80%",
      potting: "potted",
      tempRange: "65-85 F",
      soilMix: "Chunky aroid mix",
      toxicToPets: true,
      notes: "Moved to the living room window. New leaf unfurling!",
      personalityQuotes: {
        glowing: "A new leaf? Oh, you're welcome for the content.",
        settled: "Just thriving. No big deal.",
        parched: "My soil is a desert and I'm writing my farewell letter.",
        wilting: "This is your fault and we both know it.",
        dormant: "Shh. I'm sleeping. Come back in spring.",
      },
    },
    {
      id: "2",
      nickname: "Figgy",
      species: "Fiddle Leaf Fig",
      latinName: "Ficus lyrata",
      personality: "high-maintenance",
      mood: "wilting",
      categories: ["tropical", "tree"],
      daysSinceWatered: 5,
      lastWateredDate: "Feb 23, 2026",
      wateringFrequencyDays: 7,
      light: "Bright indirect",
      humidity: "50-60%",
      potting: "potted",
      tempRange: "60-75 F",
      soilMix: "Well-draining potting soil with perlite",
      toxicToPets: true,
      notes: "Rotate weekly for even growth.",
      personalityQuotes: {
        glowing: "Finally. Someone who understands haute couture.",
        settled: "I suppose this will do.",
        parched: "Was that a draft? I felt a draft.",
        wilting: "I'm literally dying and you're on your phone.",
        dormant: "Don't touch me. I'm resting.",
      },
    },
    {
      id: "3",
      nickname: "Snakey",
      species: "Snake Plant",
      latinName: "Sansevieria trifasciata",
      personality: "minimalist",
      mood: "settled",
      categories: ["succulent", "rosette"],
      daysSinceWatered: 1,
      lastWateredDate: "Feb 27, 2026",
      wateringFrequencyDays: 14,
      light: "Low to bright indirect",
      humidity: "30-50%",
      potting: "potted",
      tempRange: "60-80 F",
      soilMix: "Cactus & succulent mix",
      toxicToPets: false,
      notes: "Super low maintenance. Doing great on the shelf.",
      personalityQuotes: {
        glowing: "Purifying your air. You're welcome.",
        settled: "Still here. Still thriving. Still unbothered.",
        parched: "I've been fine for three weeks. Relax.",
        wilting: "Okay, even I have limits.",
        dormant: "Zzz.",
      },
    },
    {
      id: "4",
      nickname: "Fern Baby",
      species: "Boston Fern",
      latinName: "Nephrolepis exaltata",
      personality: "needy-artist",
      mood: "parched",
      categories: ["fern"],
      daysSinceWatered: 8,
      lastWateredDate: "Feb 20, 2026",
      wateringFrequencyDays: 3,
      light: "Medium indirect",
      humidity: "70-80%",
      potting: "potted",
      tempRange: "60-75 F",
      soilMix: "Peat-based with perlite",
      toxicToPets: false,
      notes: "Needs repotting soon -- roots visible.",
      personalityQuotes: {
        glowing: "My fronds are immaculate today.",
        settled: "The humidity is... acceptable.",
        parched: "I need humidity, not vibes.",
        wilting: "I'm losing fronds and losing hope.",
        dormant: "I'll be back when the air isn't so dry.",
      },
    },
    {
      id: "5",
      nickname: "Ivy",
      species: "Golden Pothos",
      latinName: "Epipremnum aureum",
      personality: "chill-surfer",
      mood: "settled",
      categories: ["tropical", "vine"],
      daysSinceWatered: 4,
      lastWateredDate: "Feb 24, 2026",
      wateringFrequencyDays: 7,
      light: "Low to bright indirect",
      humidity: "50-70%",
      potting: "potted",
      tempRange: "60-80 F",
      soilMix: "Standard potting mix with perlite",
      toxicToPets: true,
      notes: "Trailing beautifully from the bookshelf.",
      personalityQuotes: {
        glowing: "Dude, I'm vibing so hard right now.",
        settled: "Oh, you remembered me. Cool.",
        parched: "Bro... water?",
        wilting: "Not chill, man. Not chill at all.",
        dormant: "Taking a nap. Catch you later.",
      },
    },
    {
      id: "6",
      nickname: "Spike",
      species: "Cactus",
      latinName: "Cereus peruvianus",
      personality: "desert-philosopher",
      mood: "dormant",
      categories: ["succulent"],
      daysSinceWatered: 12,
      lastWateredDate: "Feb 16, 2026",
      wateringFrequencyDays: 21,
      light: "Direct sun",
      humidity: "20-40%",
      potting: "either",
      tempRange: "55-80 F",
      soilMix: "Sandy cactus mix with pumice",
      toxicToPets: false,
      notes: "",
      personalityQuotes: {
        glowing: "The desert blooms for those who wait.",
        settled: "Patience is my superpower.",
        parched: "I've been fine for three weeks. Relax.",
        wilting: "Even the desert has its limits.",
        dormant: "I'm contemplating existence. Don't interrupt.",
      },
    },
  ];

  export function getWorstMood(plantList: PlantEntry[]): Mood {
    const priority: Mood[] = ["wilting", "parched", "dormant", "settled", "glowing"];
    for (const mood of priority) {
      if (plantList.some((p) => p.mood === mood)) return mood;
    }
    return "settled";
  }

  export function getMoodCount(plantList: PlantEntry[]): Record<string, number> {
    const counts: Record<string, number> = {};
    for (const p of plantList) {
      counts[p.mood] = (counts[p.mood] || 0) + 1;
    }
    return counts;
  }
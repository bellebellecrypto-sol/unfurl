import React, { createContext, useContext, useReducer, useEffect, type ReactNode } from "react";
import { plants as seedPlants, type PlantEntry, type Mood, type TendLogEntry, type UnfurlMoment, type CareActionType } from "./plantData";
import {
  type GamificationState,
  DEFAULT_GAMIFICATION,
  getSeedGamification,
  ACTION_XP,
  getLevelForXp,
  getDateKey,
  isYesterday,
  isToday,
  getWeekStart,
  ACHIEVEMENTS,
} from "./gamification";

const STORAGE_KEY = "unfurl-plants";
const LOG_STORAGE_KEY = "unfurl-tend-log";
const MOMENTS_STORAGE_KEY = "unfurl-moments";
const GAMIFICATION_KEY = "unfurl-gamification";

function loadPlants(): PlantEntry[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored);
  } catch { /* fall through */ }
  return seedPlants;
}

function loadTendLog(): TendLogEntry[] {
  try {
    const stored = localStorage.getItem(LOG_STORAGE_KEY);
    if (stored) return JSON.parse(stored);
  } catch { /* fall through */ }
  return seedTendLog;
}

function loadMoments(): UnfurlMoment[] {
  try {
    const stored = localStorage.getItem(MOMENTS_STORAGE_KEY);
    if (stored) return JSON.parse(stored);
  } catch { /* fall through */ }
  return seedMoments;
}

function loadGamification(): GamificationState {
  try {
    const stored = localStorage.getItem(GAMIFICATION_KEY);
    if (stored) return JSON.parse(stored);
  } catch { /* fall through */ }
  return getSeedGamification();
}

// ── Seed tend log ──
const seedTendLog: TendLogEntry[] = [
  { id: "tl1", plantId: "1", plantNickname: "Monty", action: "Water", note: "Deep soak, drained fully", date: "Feb 26, 2026", timestamp: Date.now() - 3 * 86400000 },
  { id: "tl2", plantId: "3", plantNickname: "Snakey", action: "Observe", note: "New pup emerging at base", date: "Feb 27, 2026", timestamp: Date.now() - 2 * 86400000 },
  { id: "tl3", plantId: "5", plantNickname: "Ivy", action: "Rotate", note: "", date: "Feb 25, 2026", timestamp: Date.now() - 4 * 86400000 },
  { id: "tl4", plantId: "4", plantNickname: "Fern Baby", action: "Mist", note: "Extra humidity boost", date: "Feb 24, 2026", timestamp: Date.now() - 5 * 86400000 },
  { id: "tl5", plantId: "1", plantNickname: "Monty", action: "Observe", note: "New leaf unfurling slowly", date: "Feb 23, 2026", timestamp: Date.now() - 6 * 86400000 },
  { id: "tl6", plantId: "2", plantNickname: "Figgy", action: "Water", note: "Leaves still drooping", date: "Feb 23, 2026", timestamp: Date.now() - 6 * 86400000 },
];

// ── Seed unfurl moments ──
const seedMoments: UnfurlMoment[] = [
  {
    id: "um1",
    plantId: "1",
    plantNickname: "Monty",
    title: "The Fifth Fenestration",
    content: "A new leaf has fully unfurled, revealing five distinct fenestrations. Each split is a testament to the light you've been providing. Monstera deliciosa develops these splits as it matures \u2014 a sign of deep contentment. This leaf took 23 days from emergence to full unfurl.",
    trigger: "New leaf fully opened after 3 consecutive weeks of optimal care",
    date: "Feb 22, 2026",
    timestamp: Date.now() - 7 * 86400000,
  },
  {
    id: "um2",
    plantId: "3",
    plantNickname: "Snakey",
    title: "Silent Multiplication",
    content: "While you weren't looking, a new pup has pushed through the soil. Snake plants reproduce through rhizomes \u2014 underground stems that send up new rosettes. This quiet act of multiplication is the plant's highest expression of satisfaction with its environment.",
    trigger: "New pup detected during routine observation",
    date: "Feb 18, 2026",
    timestamp: Date.now() - 11 * 86400000,
  },
  {
    id: "um3",
    plantId: "5",
    plantNickname: "Ivy",
    title: "The Long Trail",
    content: "Your Pothos has reached a new milestone \u2014 trailing 3 feet from the shelf. Each node along this vine is capable of becoming a new plant. In the wild, Epipremnum aureum uses these trailing vines to seek out new territory, climbing trees to reach brighter light.",
    trigger: "Vine length exceeded 3 feet during monthly photo",
    date: "Feb 10, 2026",
    timestamp: Date.now() - 19 * 86400000,
  },
];

// ── Voice lines per action + mood ──
export const tendVoiceLines: Record<string, Record<string, string>> = {
  "1": {
    Water: "Finally. I was beginning to draft my farewell letter to the other plants.",
    Mist: "Oh, the humidity. I can feel my pores opening. This is art.",
    Rotate: "A new perspective? I'm already interesting from every angle.",
    Observe: "I see you noticing my new aerial root. Yes, I grew that on purpose.",
    Trim: "How dare you. But also, thank you. I look fabulous.",
    Dust: "You missed a spot. Just kidding. That was perfect.",
    Fertilize: "Nutrients? For me? How thoughtful. Prepare for dramatic new growth.",
    Repot: "A bigger home? I deserve this. More room for my roots to sprawl.",
    Prune: "Strategic pruning? Bold. But I trust your vision for my aesthetic.",
  },
  "2": {
    Water: "Finally, some attention. I was about to file a formal complaint.",
    Mist: "Misting? That's entry-level care. But I'll take it.",
    Rotate: "Another rotation? I suppose symmetry is important for someone of my stature.",
    Observe: "Yes, look at me. Take it all in. I'm a masterpiece.",
    Trim: "You're removing my imperfections? How very... proactive of you.",
    Dust: "My leaves are my canvas. Please handle with appropriate reverence.",
    Fertilize: "Premium nutrients? As it should be. I expect only the best.",
    Repot: "About time. I was getting cramped in there.",
    Prune: "Selective pruning? I appreciate your discerning eye.",
  },
  "3": {
    Water: "I didn't need that. But... thanks, I guess.",
    Mist: "Unnecessary. But I won't complain. That's not my style.",
    Rotate: "I look the same from every angle. Minimalism, darling.",
    Observe: "Another day of quiet excellence. You could learn a lot from me.",
    Trim: "There's nothing to trim. I'm already perfect.",
    Dust: "Efficient. I appreciate that in a plant parent.",
    Fertilize: "I don't need much, but I won't refuse. Efficiency at its finest.",
    Repot: "New pot. Same unbothered energy.",
    Prune: "Minimalist pruning. I respect that.",
  },
  "4": {
    Water: "The water... it's... *chef's kiss*. Keep going.",
    Mist: "The humidity... YES. More. Never stop.",
    Rotate: "I'm equally beautiful from every angle, but sure.",
    Observe: "You see these fronds? This took EFFORT.",
    Trim: "The dead fronds are my emotional baggage. Thank you for this.",
    Dust: "Gently, please. These fronds are delicate.",
    Fertilize: "Nutrients! My fronds will be GLORIOUS. You'll see.",
    Repot: "Fresh soil! The moisture retention! I'm crying happy tears.",
    Prune: "Removing the drama. I feel lighter already.",
  },
  "5": {
    Water: "Oh hey. Yeah, I needed that. No big deal though.",
    Mist: "Cool, cool. Moisture. Totally chill about it.",
    Rotate: "Dude, I trail in every direction anyway.",
    Observe: "You checked in? That's like... really nice, man.",
    Trim: "Trim a vine, grow two more. That's just how I roll.",
    Dust: "Oh, you're cleaning me? That's rad. I was getting dusty.",
    Fertilize: "Whoa, plant food. Thanks, bro. I'll put it to good use.",
    Repot: "New digs? Sweet. More room to sprawl.",
    Prune: "Propagation time? Nice. Share the vibes, man.",
  },
  "6": {
    Water: "In the desert, water is a memory. Thank you for this one.",
    Mist: "Unnecessary. But I won't refuse a gift.",
    Rotate: "I face the sun. The sun doesn't care about angles.",
    Observe: "Time moves differently for those of us who measure life in decades.",
    Trim: "I have no leaves to trim. Only spines. And those stay.",
    Dust: "Even the desert needs tending. Noted.",
    Fertilize: "Patience and nutrients. The desert way of growth.",
    Repot: "A new vessel. The desert expands slowly, but surely.",
    Prune: "There is nothing excess to remove. Only essence remains.",
  },
};

// ── Actions ──
type Action =
  | { type: "UPDATE_PLANT"; id: string; updates: Partial<PlantEntry> }
  | { type: "DELETE_PLANT"; id: string }
  | { type: "ADD_PLANT"; plant: PlantEntry }
  | { type: "TEND_PLANT"; id: string; actions?: CareActionType[]; observation?: string }
  | { type: "SET_WEEKLY_GOAL"; goal: number }
  | { type: "DISMISS_LEVEL_UP" }
  | { type: "DISMISS_UNFURL_MOMENT" };

interface AppState {
  plants: PlantEntry[];
  tendLog: TendLogEntry[];
  moments: UnfurlMoment[];
  gamification: GamificationState;
  pendingLevelUp: { oldLevel: number; newLevel: number; newName: string } | null;
  pendingAchievements: string[];
  lastXpGained: number;
  pendingUnfurlMoment: UnfurlMoment | null;
}

function checkAchievements(
  state: AppState,
  totalTends: number,
  actions: string[],
  newStreak: number,
): string[] {
  const g = state.gamification;
  const unlocked = new Set(g.unlockedAchievements);
  const newlyUnlocked: string[] = [];

  const check = (id: string, condition: boolean) => {
    if (!unlocked.has(id) && condition) newlyUnlocked.push(id);
  };

  check("first_tend", totalTends >= 1);
  check("ten_tends", totalTends >= 10);
  check("fifty_tends", totalTends >= 50);
  check("hundred_tends", totalTends >= 100);

  const newActionCounts = { ...g.actionCounts };
  actions.forEach((a) => { newActionCounts[a] = (newActionCounts[a] || 0) + 1; });
  const allSix = ["Water", "Mist", "Rotate", "Observe", "Trim", "Dust"].every(
    (a) => (newActionCounts[a] || 0) > 0
  );
  check("all_actions", allSix);
  check("water_ten", (newActionCounts["Water"] || 0) >= 10);

  const hour = new Date().getHours();
  check("night_owl", hour >= 22 || hour < 5);
  check("early_bird", hour >= 5 && hour < 7);

  check("streak_3", newStreak >= 3);
  check("streak_7", newStreak >= 7);
  check("streak_14", newStreak >= 14);
  check("streak_30", newStreak >= 30);
  check("streak_100", newStreak >= 100);

  check("first_plant", state.plants.length >= 1);
  check("five_plants", state.plants.length >= 5);
  check("ten_plants", state.plants.length >= 10);
  check("all_glowing", state.plants.length > 0 && state.plants.every((p) => p.mood === "glowing"));

  const newXp = g.xp + actions.reduce((sum, a) => sum + (ACTION_XP[a] || 3), 0);
  const newLevel = getLevelForXp(newXp);
  check("level_3", newLevel.level >= 3);
  check("level_5", newLevel.level >= 5);
  check("level_7", newLevel.level >= 7);
  check("level_10", newLevel.level >= 10);
  check("first_unfurl", state.moments.length >= 1);
  check("xp_500", newXp >= 500);
  check("xp_1000", newXp >= 1000);

  const currentWeek = getWeekStart();
  const weeklyTends = g.weekStartDate === currentWeek ? g.weeklyTends + actions.length : actions.length;
  check("weekly_goal", weeklyTends >= g.weeklyGoal);

  return newlyUnlocked;
}

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case "UPDATE_PLANT":
      return {
        ...state,
        plants: state.plants.map((p) =>
          p.id === action.id ? { ...p, ...action.updates } : p
        ),
      };
    case "DELETE_PLANT":
      return {
        ...state,
        plants: state.plants.filter((p) => p.id !== action.id),
      };
    case "ADD_PLANT": {
      const newPlants = [...state.plants, action.plant];
      const addUnlocks: string[] = [];
      const g = state.gamification;
      if (!g.unlockedAchievements.includes("first_plant") && newPlants.length >= 1) addUnlocks.push("first_plant");
      if (!g.unlockedAchievements.includes("five_plants") && newPlants.length >= 5) addUnlocks.push("five_plants");
      if (!g.unlockedAchievements.includes("ten_plants") && newPlants.length >= 10) addUnlocks.push("ten_plants");

      return {
        ...state,
        plants: newPlants,
        gamification: addUnlocks.length > 0
          ? { ...g, unlockedAchievements: [...g.unlockedAchievements, ...addUnlocks] }
          : g,
        pendingAchievements: [...state.pendingAchievements, ...addUnlocks],
      };
    }
    case "TEND_PLANT": {
      const now = Date.now();
      const dateStr = new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
      const plant = state.plants.find((p) => p.id === action.id);
      if (!plant) return state;

      const actions: CareActionType[] = action.actions || ["Water"];
      const newLogs: TendLogEntry[] = actions.map((a, i) => ({
        id: `tl-${now}-${i}`,
        plantId: plant.id,
        plantNickname: plant.nickname,
        action: a,
        note: action.observation || "",
        date: dateStr,
        timestamp: now,
      }));

      let newMood: Mood = plant.mood;
      if (actions.includes("Water")) {
        if (plant.mood === "wilting") newMood = "parched";
        else if (plant.mood === "parched") newMood = "settled";
        else if (plant.mood === "settled") newMood = "glowing";
      } else if (actions.length > 0) {
        if (plant.mood === "wilting") newMood = "parched";
        else if (plant.mood === "parched") newMood = "settled";
      }

      // Build plant updates based on actions performed
      const plantUpdates: Partial<PlantEntry> = { mood: newMood };

      if (actions.includes("Water")) {
        plantUpdates.daysSinceWatered = 0;
        plantUpdates.lastWateredDate = "Just now";
      }

      if (actions.includes("Fertilize")) {
        plantUpdates.lastFertilizedDate = dateStr;
      }

      if (actions.includes("Repot")) {
        plantUpdates.lastRepottedDate = dateStr;
      }

      // Check for unfurl trigger
      let newMoments = state.moments;
      let pendingUnfurlMoment: UnfurlMoment | null = state.pendingUnfurlMoment;
      const totalTends = state.tendLog.length + actions.length;
      if (totalTends > 0 && totalTends % 10 === 0) {
        const unfurl: UnfurlMoment = {
          id: `um-${now}`,
          plantId: plant.id,
          plantNickname: plant.nickname,
          title: `${plant.nickname}'s Milestone`,
          content: `After ${totalTends} recorded tend actions, ${plant.nickname} is showing signs of deep contentment. The consistent care you've provided has created the ideal conditions for growth. Keep going \u2014 great things unfurl with patience.`,
          trigger: `${totalTends} total tend actions recorded`,
          date: dateStr,
          timestamp: now,
        };
        newMoments = [unfurl, ...state.moments];
        pendingUnfurlMoment = unfurl;
      }

      // ── Gamification ──
      const g = state.gamification;
      const todayKey = getDateKey();
      const currentWeek = getWeekStart();

      const xpGained = actions.reduce((sum, a) => sum + (ACTION_XP[a] || 3), 0);
      const newXp = g.xp + xpGained;

      let newStreak = g.streak;
      if (!isToday(g.lastTendDate)) {
        if (isYesterday(g.lastTendDate) || g.lastTendDate === "") {
          newStreak = g.streak + 1;
        } else {
          newStreak = 1;
        }
      }
      const newLongest = Math.max(g.longestStreak, newStreak);

      const weeklyTends = g.weekStartDate === currentWeek ? g.weeklyTends + actions.length : actions.length;

      const activeDays = g.activeDays.includes(todayKey)
        ? g.activeDays
        : [...g.activeDays, todayKey].slice(-90);

      const actionCounts = { ...g.actionCounts };
      actions.forEach((a) => { actionCounts[a] = (actionCounts[a] || 0) + 1; });

      const oldLevel = getLevelForXp(g.xp);
      const newLevel = getLevelForXp(newXp);
      const leveledUp = newLevel.level > oldLevel.level
        ? { oldLevel: oldLevel.level, newLevel: newLevel.level, newName: newLevel.name }
        : null;

      const newAchievements = checkAchievements(
        { ...state, moments: newMoments },
        totalTends,
        actions,
        newStreak,
      );

      const updatedGamification: GamificationState = {
        xp: newXp,
        streak: newStreak,
        longestStreak: newLongest,
        lastTendDate: todayKey,
        weeklyGoal: g.weeklyGoal,
        weeklyTends: weeklyTends,
        weekStartDate: currentWeek,
        unlockedAchievements: [...g.unlockedAchievements, ...newAchievements],
        activeDays,
        actionCounts,
      };

      return {
        ...state,
        plants: state.plants.map((p) =>
          p.id === action.id
            ? { ...p, ...plantUpdates }
            : p
        ),
        tendLog: [...newLogs, ...state.tendLog],
        moments: newMoments,
        gamification: updatedGamification,
        pendingLevelUp: leveledUp || state.pendingLevelUp,
        pendingAchievements: [...state.pendingAchievements, ...newAchievements],
        lastXpGained: xpGained,
        pendingUnfurlMoment,
      };
    }
    case "SET_WEEKLY_GOAL":
      return {
        ...state,
        gamification: { ...state.gamification, weeklyGoal: action.goal },
      };
    case "DISMISS_LEVEL_UP":
      return {
        ...state,
        pendingLevelUp: null,
        pendingAchievements: [],
      };
    case "DISMISS_UNFURL_MOMENT":
      return { ...state, pendingUnfurlMoment: null };
    default:
      return state;
  }
}

interface PlantStoreCtx {
  plants: PlantEntry[];
  tendLog: TendLogEntry[];
  moments: UnfurlMoment[];
  gamification: GamificationState;
  pendingLevelUp: AppState["pendingLevelUp"];
  pendingAchievements: string[];
  lastXpGained: number;
  pendingUnfurlMoment: UnfurlMoment | null;
  dispatch: React.Dispatch<Action>;
}

const PlantContext = createContext<PlantStoreCtx>({
  plants: seedPlants,
  tendLog: [],
  moments: [],
  gamification: DEFAULT_GAMIFICATION,
  pendingLevelUp: null,
  pendingAchievements: [],
  lastXpGained: 0,
  pendingUnfurlMoment: null,
  dispatch: () => {},
});

export function PlantProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, null, () => ({
    plants: loadPlants(),
    tendLog: loadTendLog(),
    moments: loadMoments(),
    gamification: loadGamification(),
    pendingLevelUp: null,
    pendingAchievements: [],
    lastXpGained: 0,
    pendingUnfurlMoment: null,
  }));

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.plants));
      localStorage.setItem(LOG_STORAGE_KEY, JSON.stringify(state.tendLog));
      localStorage.setItem(MOMENTS_STORAGE_KEY, JSON.stringify(state.moments));
      localStorage.setItem(GAMIFICATION_KEY, JSON.stringify(state.gamification));
    } catch { /* quota exceeded */ }
  }, [state]);

  return (
    <PlantContext.Provider value={{
      plants: state.plants,
      tendLog: state.tendLog,
      moments: state.moments,
      gamification: state.gamification,
      pendingLevelUp: state.pendingLevelUp,
      pendingAchievements: state.pendingAchievements,
      lastXpGained: state.lastXpGained,
      pendingUnfurlMoment: state.pendingUnfurlMoment,
      dispatch,
    }}>
      {children}
    </PlantContext.Provider>
  );
}

export function usePlants() {
  return useContext(PlantContext);
}
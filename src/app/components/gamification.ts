// ── XP rewards per action ──
export const ACTION_XP: Record<string, number> = {
  Water: 10,
  Mist: 5,
  Rotate: 5,
  Observe: 3,
  Trim: 8,
  Dust: 5,
  Fertilize: 12,
  Repot: 15,
  Prune: 10,
};

// ── Level thresholds ──
export interface LevelInfo {
  level: number;
  name: string;
  minXp: number;
  maxXp: number;
}

export const LEVELS: LevelInfo[] = [
  { level: 1, name: "Seedling", minXp: 0, maxXp: 30 },
  { level: 2, name: "Sprout", minXp: 30, maxXp: 80 },
  { level: 3, name: "Sapling", minXp: 80, maxXp: 160 },
  { level: 4, name: "Grower", minXp: 160, maxXp: 300 },
  { level: 5, name: "Cultivator", minXp: 300, maxXp: 500 },
  { level: 6, name: "Botanist", minXp: 500, maxXp: 800 },
  { level: 7, name: "Green Thumb", minXp: 800, maxXp: 1200 },
  { level: 8, name: "Plant Whisperer", minXp: 1200, maxXp: 1800 },
  { level: 9, name: "Root Keeper", minXp: 1800, maxXp: 2500 },
  { level: 10, name: "Forest Elder", minXp: 2500, maxXp: Infinity },
];

export function getLevelForXp(xp: number): LevelInfo {
  for (let i = LEVELS.length - 1; i >= 0; i--) {
    if (xp >= LEVELS[i].minXp) return LEVELS[i];
  }
  return LEVELS[0];
}

export function getXpProgress(xp: number): { current: number; needed: number; percent: number } {
  const level = getLevelForXp(xp);
  if (level.maxXp === Infinity) return { current: xp - level.minXp, needed: 1, percent: 100 };
  const current = xp - level.minXp;
  const needed = level.maxXp - level.minXp;
  return { current, needed, percent: Math.min((current / needed) * 100, 100) };
}

// ── Achievement definitions ──
export interface AchievementDef {
  id: string;
  title: string;
  description: string;
  icon: string; // emoji
  category: "care" | "streak" | "collection" | "milestone";
  condition: string; // human-readable
}

export const ACHIEVEMENTS: AchievementDef[] = [
  // Care
  { id: "first_tend", title: "First Touch", description: "Complete your first tend", icon: "sprout", category: "care", condition: "1 total tend" },
  { id: "ten_tends", title: "Green Routine", description: "Complete 10 tend actions", icon: "leaf", category: "care", condition: "10 total tends" },
  { id: "fifty_tends", title: "Devoted Gardener", description: "Complete 50 tend actions", icon: "flower2", category: "care", condition: "50 total tends" },
  { id: "hundred_tends", title: "Centurion", description: "Complete 100 tend actions", icon: "trees", category: "care", condition: "100 total tends" },
  { id: "all_actions", title: "Full Repertoire", description: "Use every care action at least once", icon: "target", category: "care", condition: "All 6 action types used" },
  { id: "water_ten", title: "Hydration Station", description: "Water plants 10 times", icon: "droplets", category: "care", condition: "10 water actions" },
  { id: "night_owl", title: "Night Owl", description: "Tend after 10pm", icon: "moon", category: "care", condition: "Tend between 10pm–5am" },
  { id: "early_bird", title: "Early Bird", description: "Tend before 7am", icon: "sunrise", category: "care", condition: "Tend between 5am–7am" },

  // Streaks
  { id: "streak_3", title: "Momentum", description: "3-day tend streak", icon: "flame", category: "streak", condition: "3 consecutive days" },
  { id: "streak_7", title: "Weekly Warrior", description: "7-day tend streak", icon: "zap", category: "streak", condition: "7 consecutive days" },
  { id: "streak_14", title: "Fortnight Force", description: "14-day tend streak", icon: "shield", category: "streak", condition: "14 consecutive days" },
  { id: "streak_30", title: "Monthly Master", description: "30-day tend streak", icon: "crown", category: "streak", condition: "30 consecutive days" },
  { id: "streak_100", title: "Century Club", description: "100-day tend streak", icon: "gem", category: "streak", condition: "100 consecutive days" },

  // Collection
  { id: "first_plant", title: "New Leaf", description: "Add your first plant", icon: "sprout", category: "collection", condition: "1 plant added" },
  { id: "five_plants", title: "Growing Family", description: "Grow your collection to 5", icon: "flower", category: "collection", condition: "5 plants" },
  { id: "ten_plants", title: "Plant Parent", description: "Care for 10 plants", icon: "home", category: "collection", condition: "10 plants" },
  { id: "all_glowing", title: "Garden of Eden", description: "All plants glowing at once", icon: "sparkles", category: "collection", condition: "All plants mood: glowing" },

  // Milestones
  { id: "level_3", title: "Sapling Status", description: "Reach level 3", icon: "leaf", category: "milestone", condition: "Level 3" },
  { id: "level_5", title: "Cultivator Class", description: "Reach level 5", icon: "flower2", category: "milestone", condition: "Level 5" },
  { id: "level_7", title: "Green Thumb", description: "Reach level 7", icon: "heart", category: "milestone", condition: "Level 7" },
  { id: "level_10", title: "Forest Elder", description: "Reach max level", icon: "tree-pine", category: "milestone", condition: "Level 10" },
  { id: "first_unfurl", title: "First Unfurl", description: "Witness your first unfurl moment", icon: "wind", category: "milestone", condition: "1 unfurl moment" },
  { id: "weekly_goal", title: "Goal Getter", description: "Complete a weekly tend goal", icon: "target", category: "milestone", condition: "Weekly goal met" },
  { id: "xp_500", title: "Half K", description: "Earn 500 Growth Points", icon: "star", category: "milestone", condition: "500 XP" },
  { id: "xp_1000", title: "Thousand Strong", description: "Earn 1,000 Growth Points", icon: "trophy", category: "milestone", condition: "1,000 XP" },
];

// ── Gamification state ──
export interface GamificationState {
  xp: number;
  streak: number;
  longestStreak: number;
  lastTendDate: string; // YYYY-MM-DD
  weeklyGoal: number; // number of tends per week
  weeklyTends: number;
  weekStartDate: string; // YYYY-MM-DD
  unlockedAchievements: string[]; // achievement IDs
  activeDays: string[]; // YYYY-MM-DD array for heatmap (last 90 days max)
  actionCounts: Record<string, number>; // per-action totals
}

export const DEFAULT_GAMIFICATION: GamificationState = {
  xp: 0,
  streak: 0,
  longestStreak: 0,
  lastTendDate: "",
  weeklyGoal: 7,
  weeklyTends: 0,
  weekStartDate: "",
  unlockedAchievements: [],
  activeDays: [],
  actionCounts: {},
};

// ── Streak helpers ──
export function getDateKey(d: Date = new Date()): string {
  return d.toISOString().slice(0, 10);
}

export function isYesterday(dateKey: string): boolean {
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  return getDateKey(yesterday) === dateKey;
}

export function isToday(dateKey: string): boolean {
  return getDateKey() === dateKey;
}

export function getWeekStart(): string {
  const d = new Date();
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1);
  const monday = new Date(d.setDate(diff));
  return getDateKey(monday);
}

// ── Seed data for demo ──
export function getSeedGamification(): GamificationState {
  const today = new Date();
  const days: string[] = [];
  // Generate some past active days for heatmap
  for (let i = 1; i <= 6; i++) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    days.push(getDateKey(d));
  }
  // Add some scattered older days
  for (let i = 8; i <= 45; i += 2) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    if (Math.random() > 0.3) days.push(getDateKey(d));
  }

  return {
    xp: 87,
    streak: 6,
    longestStreak: 6,
    lastTendDate: getDateKey(new Date(today.getTime() - 86400000)),
    weeklyGoal: 7,
    weeklyTends: 4,
    weekStartDate: getWeekStart(),
    unlockedAchievements: ["first_tend", "first_plant", "ten_tends", "streak_3", "five_plants", "water_ten"],
    activeDays: days,
    actionCounts: { Water: 12, Mist: 4, Rotate: 3, Observe: 8, Trim: 1, Dust: 2 },
  };
}
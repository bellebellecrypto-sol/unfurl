# Unfurl — Figma Make Build Prompts

Paste one at a time. Let each complete before starting the next.
Recommended sequence: Prompt 1 → 3 → 2 → 4 → 6 → 5

---

## Prompt 1: Design System & Theme

Update the design system across the entire Unfurl app. Do not change structure. Only visual styling.

**TYPOGRAPHY:**
- Do not change fonts or font imports. Keep the existing typography system and hierarchy.

**COLORS:**
- Keep the existing base palette. Do not introduce a new palette.
- Mood can shift the UI slightly using shade, tint, saturation, and brightness adjustments. No full theme swaps.
- Do not hardcode new global brand colors unless they already exist in the current system.

**COMPONENTS:** Cards 16px radius, pills 50px radius, mood pills = 6px dot + Space Mono 8px.
Bottom nav: Space Mono 7px uppercase, active Grape Soda, inactive Tar 25%.
Safe areas: 54px top, 34px bottom. 390x844 viewport. NO hamburger menus, NO FABs.

---

## Prompt 2: Home Screen Enhancement

Enhance HomeScreen. Keep all existing functionality.

1. STREAK: Pill badge top-right "fire N" Space Mono 10px, Tar bg, Oat Milk text. Tap -> bottom sheet with streak details.
2. GREETING: Time-based. "Good morning/afternoon/evening". Fraunces italic, Tar 40%.
3. SEASON BAR: 32px full-width, Tar 4% bg. Space Mono 8px center, Tar 30%. "SPRING - Growth season - watch for new leaves"
4. HERO CARD: Dynamic. if Wilting plant: Flamingo bg + plant quote + "Tend Now ->". If Parched: Teal. If Glowing: Grape Soda. Default: daily fact on Tar 6%.
5. QUICK TEND ROW: Horizontal scroll, 44px circles with PlantIcon. Needs-tending = full opacity + mood color ring. Already tended = 40% + lime checkmark.
6. MOOD BARS: 3px tall bar at bottom of each plant card. 7 segments colored by daily mood. Today = rightmost.

---

## Prompt 3: Plant Detail Overhaul

Rebuild PlantDetailScreen with subtle mood overlays within the base palette.

MOOD ZONE (top 45%): Base surface with a subtle mood-tinted overlay (about 6% to 12% opacity). White text where needed, but keep contrast accessible. Mood pill is primary mood indicator. Avoid full-bleed solid mood fills.

SCROLL: Mood zone collapses to 56px nav bar with plant name centered and a subtle tinted strip or soft background tint.

CONTENT (Oat Milk bg): Action pills ("Tend Now" primary + secondary), Care Rhythm ring (120px, 6px stroke, countdown center), Unfurl Collection badges (2-col grid, earned + locked), Growth Log thumbnails, Notes textarea.

---

## Prompt 4: Daily Tend Ritual

Redesign DailyTendFlow as phased ritual.

PHASE 1 ARRIVE: 3s breathing circle (80px->120px->80px), "Take a moment with [Plant]" accent italic white 60%. Skip option.
PHASE 2 TEND: One task at a time. Icon + name + description + "Done" pill. Card animates left on complete, next slides from right.
PHASE 3 KNOWLEDGE DROP: Tar bg, Grape Soda 8% card. "READING THE LEAVES" label. Plant fact in accent italic. "Continue ->" Acid Lime pill.
PHASE 4 CELEBRATE: "All tended!" display font Acid Lime. Streak count. Mood change if applicable.
PHASE 5 BONUS (30%): Honey 10% bg, dashed border. Challenge + "Maybe later" skip.

---

## Prompt 5: Greenhouse & Social

Add Greenhouse gallery (bottom tab) and Plant Pals feed.

GREENHOUSE: Masonry 2-col grid. Cards: 4px left border (mood color), white bg, plant name + mood pill + quote. Share button -> bottom sheet with link. Guestbook section with mock visitor notes.

PLANT PALS: Card on Home "2 friends had moments" -> feed screen. Mock cards: avatar + name + activity + timestamp. "Nice!" reaction + "Visit ->" link. 5 mock items.

---

## Prompt 6: Profile & Celebrations

Enhance MeScreen + add Unfurl Moments overlay.

ME: "Green Thumb" display font 28px Grape Soda. Level 18. XP bar. 2-col stats grid (streak, tends, saved, moments). 3-col achievement badges (earned full color, locked grey). Share card button.

UNFURL OVERLAY: Full-screen Grape Soda bg. Scale-in animation. 25 floating particles (white/lime/honey). Milestone title (display 36px white), description, quote. "Save" (Acid Lime) + "Share" (white border) CTAs.

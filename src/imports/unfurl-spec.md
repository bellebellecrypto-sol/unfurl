# Unfurl — Technical & Design Spec for Figma Make

> **Version:** 1.0 — March 2026
> **Purpose:** Paste this entire document (or relevant sections) as context before every Figma Make prompt. It ensures every screen shares the same design system, interaction patterns, and brand personality.
> **Platform:** Progressive Web App (PWA) — feels like an iOS app, lives on the home screen, no App Store required.

---

## 1. Product Overview

### What Is Unfurl?

Unfurl is a plant care companion app built as a PWA. It uses a **Tamagotchi-style tend loop** — your plants have moods, personalities, and need daily attention. The core cycle is: **check mood → tend → watch it unfurl.**

**Tagline:** *Tend daily. Watch it unfurl.*

### Core Concept

Plants aren't static database entries — they're living characters with moods that shift based on your care. Each plant has a personality voice that speaks in first person ("Oh, you remembered me. Cool."). The app rewards consistent tending with **Unfurl Moments** — milestone celebrations when something special happens (new leaf, first flower, recovery from near-death).

### Target User

Design-literate plant parent (25–40) who wants a beautiful, opinionated app — not a generic garden utility. They care about aesthetics as much as function. Think: someone who'd screenshot the app for their Instagram story.

---

## 2. Platform & Technical Constraints

### PWA on iOS — The Rules

This is a **web app that mimics a native iOS app**. Every screen must feel like it belongs on an iPhone, but it's built with HTML/CSS/JS.

**Viewport:** 390 × 844px (iPhone 14 / 15 baseline)

**iOS-Native Patterns to Follow:**
- `env(safe-area-inset-top)` and `env(safe-area-inset-bottom)` for notch/home indicator
- Status bar area: 54px top padding (time, signal, battery — rendered by iOS, not us)
- Home indicator: 34px bottom padding
- Large title pattern: 34px bold title that scrolls up and collapses into a 17px nav bar title
- Rubber-band scroll (overscroll behavior)
- Bottom sheet modals that slide up with a drag handle (5px × 36px rounded bar, centered)
- No browser chrome — runs fullscreen via `display: standalone` in manifest
- Haptic-style feedback on key actions (visual pulse/scale animation as proxy)
- Pull-to-refresh gesture on list screens
- Swipe-back navigation from left edge

**iOS-Native Patterns to Avoid:**
- No Android-style hamburger menus
- No floating action buttons (FAB)
- No top tabs — use segmented controls or bottom nav instead
- No toast notifications at the top — use inline feedback or bottom snackbars
- No custom scrollbars

**Technical Stack:**
- Figma Make → GitHub → Vercel (auto-deploy on push)
- PWA manifest + service worker for Add to Home Screen
- iOS 16.4+ required (push notification support)
- Local storage + static JSON plant database
- Optional Supabase later for cross-device sync
- Vision AI integration for monthly plant photo analysis (future)

---

## 3. Design System

### 3.1 Typography

**Font stack — still being finalized. Current frontrunners shown below. Use Google Fonts CDN for guaranteed rendering.**

| Role | Font | Weight | Usage |
|------|------|--------|-------|
| **Display / Wordmark** | *TBD — choosing between: Bagel Fat One, Caprasimo, Sigmar, Fredoka 700* | 700–900 | App wordmark, screen hero titles, plant names on detail screens, mood labels on full-bleed color screens |
| **Accent / Plant Voice** | Bonny Variable Italic (local) or Fraunces Italic (Google Fonts fallback) | 500 italic | Plant personality quotes, tagline, lore text, "Reading the Leaves" prompts |
| **Body** | DM Sans | 400, 500, 600, 700 | All body copy, descriptions, care instructions, UI labels |
| **Mono / Labels** | Space Mono | 400 | Metadata, timestamps, screen section labels, data readouts, nav items. Always uppercase with 2–3px letter-spacing |

**Type Scale (Mobile):**

| Token | Size | Weight | Line Height | Usage |
|-------|------|--------|-------------|-------|
| `display-xl` | 44px | 900 | 1.0 | Wordmark on home screen |
| `display-lg` | 32px | 700–900 | 1.05 | Screen hero titles ("3 plants glowing") |
| `display-md` | 24px | 700 | 1.1 | Plant names on detail, section headers |
| `heading` | 18px | 700 | 1.2 | Card titles, hero card heading |
| `body-lg` | 16px | 400 | 1.6 | Primary body text, descriptions |
| `body` | 14px | 400 | 1.5 | Secondary body, care instructions |
| `caption` | 12px | 500 | 1.4 | Supporting text, latin names |
| `label` | 10px | 400 | 1.3 | Mono labels, timestamps, nav |
| `micro` | 8px | 400 | 1.2 | Mood pill labels, metadata |

### 3.2 Color Palette

**Direction locked: "Fever Dream" — a bold, saturated, unexpected palette. Exact hex values being finalized across 4 variations. Current OG version below.**

| Token | Name | Hex | Usage |
|-------|------|-----|-------|
| `color-hero` | Grape Soda | `#A23DE8` | Primary brand color. Hero cards, wordmark on light bg, active nav, Glowing mood |
| `color-secondary` | Acid Lime | `#B8FF4A` | Settled mood, success states, CTAs on dark bg, wordmark on dark bg |
| `color-accent-1` | Flamingo | `#E84890` | Wilting mood, alerts, destructive states |
| `color-accent-2` | Deep Teal | `#2895A8` | Parched mood, water-related UI, info states |
| `color-accent-3` | Honey | `#F0C858` | Dormant mood, warnings, secondary highlights |
| `color-surface` | Oat Milk | `#F8F3E8` | Light mode background, card backgrounds |
| `color-dark` | Tar | `#1E1A16` | Dark mode background, primary text on light |
| `color-card` | White | `#FFFFFF` | Card surfaces on light mode (with 1px border) |
| `color-border` | — | `rgba(0,0,0,0.06)` | Card borders, dividers on light mode |
| `color-border-dark` | — | `rgba(255,255,255,0.06)` | Card borders, dividers on dark mode |

**Plant Mood → Color Mapping:**

| Mood | Color | Meaning | Visual Treatment |
|------|-------|---------|-----------------|
| **Glowing** | Grape Soda `#A23DE8` | Thriving, just hit a milestone | Full-bleed purple bg on detail screen, purple dot + pill |
| **Settled** | Acid Lime `#B8FF4A` | Doing great, keep it up | Full-bleed lime bg, green dot + pill |
| **Parched** | Deep Teal `#2895A8` | Needs water | Full-bleed teal bg, teal dot + pill |
| **Wilting** | Flamingo `#E84890` | Needs urgent attention | Full-bleed pink bg, pink dot + pill |
| **Dormant** | Honey `#F0C858` | Seasonal rest, leave alone | Full-bleed honey bg, amber dot + pill |

**Color-Blocking System:**
Every plant detail screen uses the mood color as a full-bleed background. This is the core visual identity — the app literally changes color based on how your plants are doing. Home screen is always the neutral surface color with colored cards/pills.

**Palette Variations Under Consideration:**
- **Berry Shift:** Deeper violet `#7A2FB8`, petal frost surface `#F5EDF0`, nightshade dark `#1A1620`
- **Warm Shift:** Coffee dark `#39241F`, cream surface `#FFFEC5`, caramel dormant `#D0A870`
- **Burgundy Mix:** Burgundy hero `#80112A`, champagne surface `#F7E7CE`, periwinkle dormant `#B5BEDD`

### 3.3 Spacing & Layout

| Token | Value | Usage |
|-------|-------|-------|
| `space-xs` | 4px | Tight gaps, inline spacing |
| `space-sm` | 8px | Between related elements |
| `space-md` | 12px | Card internal padding, list item gaps |
| `space-lg` | 16px | Section gaps, card gaps |
| `space-xl` | 20px | Card padding, screen horizontal padding |
| `space-2xl` | 24px | Between sections |
| `space-3xl` | 32px | Major section breaks |
| `space-4xl` | 48px | Screen top padding (below safe area) |

**Screen horizontal padding:** 20px left/right (consistent on all screens)
**Card padding:** 16–20px internal
**Card gap:** 8–12px between cards in a list

### 3.4 Component Library

**Cards:**
- Border radius: 20px
- Background: white (light mode) / `rgba(255,255,255,0.04)` (dark mode)
- Border: 1px solid `rgba(0,0,0,0.06)` (light) / `rgba(255,255,255,0.06)` (dark)
- Shadow: none (flat design, borders only)
- Padding: 16px

**Hero Cards (mood-colored):**
- Border radius: 16px
- Background: mood color (full saturation)
- Text: white or dark depending on mood color contrast
- Padding: 18px
- Contains: display heading, body description, CTA button

**Buttons:**
- Primary: fully rounded pill, mood color or `color-dark` bg, contrasting text
- Border radius: 50px (full pill)
- Padding: 10px 24px
- Font: DM Sans 600, 14px
- States: default, pressed (scale 0.97 + darken 10%), disabled (40% opacity)

**Mood Pills:**
- Inline status indicators on plant cards
- Layout: 6px color dot + mood label in Space Mono 8px uppercase
- Background: mood color at 8% opacity
- Text: mood color at full saturation
- Border radius: 50px
- Padding: 4px 12px

**Bottom Navigation:**
- 4 tabs: Home, Plants, Greenhouse, Me
- Font: Space Mono, 7–8px, uppercase, 1.5px letter-spacing
- Active: brand hero color, full opacity
- Inactive: 25% opacity
- Height: 56px + safe area bottom padding
- Border top: 1px solid `rgba(0,0,0,0.06)`
- No icons initially — text-only tabs (can add later)

**Bottom Sheets:**
- Slide up from bottom, overlay with `rgba(0,0,0,0.3)` scrim
- Border radius: 24px top-left, 24px top-right
- Drag handle: 5px × 36px, rounded, centered, 8px from top
- Max height: 85vh
- Background: surface color

**Segmented Controls (instead of tabs):**
- iOS-style pill selector
- Background: `rgba(0,0,0,0.05)`
- Active segment: white bg, shadow
- Border radius: 8px outer, 6px inner segments
- Font: DM Sans 500, 13px

### 3.5 Iconography

- Style: botanical line icons
- Stroke: 1.5px, rounded caps and joins
- Grid: 24 × 24px
- Color: inherits from text color
- Categories: water drop, sun, soil/pot, humidity cloud, thermometer, skull (toxicity), leaf, bell (reminder), camera, settings gear
- No filled icons — outline only

### 3.6 Imagery

- No photographs in V1
- Tone-on-tone SVG illustrations: leaf shapes, vines, root systems
- Applied at low opacity (5–10%) as section backgrounds
- Color: slightly darker shade of the current background
- Hero illustrations for empty states ("Add your first plant" etc.)

---

## 4. Screen Architecture

### Navigation Structure

```
Bottom Nav
├── Home (Today)          — Daily overview, mood summary, today's tasks
├── Plants                — Personal collection grid/list
│   └── Plant Detail      — Individual plant with mood, care, history
│       ├── Daily Tend    — Today's care checklist for this plant
│       ├── Growth Log    — Photo timeline + visual history
│       └── Unfurl Moment — Milestone celebration screen
├── Greenhouse            — Plant library browser + care encyclopedia
│   ├── Plant Library     — Browse/search all plants
│   ├── Soil Guide        — Soil mix recipes
│   └── Conditions Ref    — Light/humidity/temp guide
└── Me                    — Settings, profile, preferences
    └── Onboarding        — First-run flow (3–4 screens)
```

### 4.1 Home / Today Screen

**Purpose:** Daily dashboard. "What do my plants need today?"

**Layout (top to bottom):**
1. **Status bar safe area** (54px)
2. **Wordmark** — "unfurl" in display font, hero color, left-aligned
3. **Greeting** — "Good morning, [Name]" in accent italic font, 40% opacity
4. **Hero card** — Full-width, mood-colored background (uses the "worst" mood across all plants)
   - Display heading: "[N] plants [mood]" (e.g., "3 plants glowing")
   - Body: Teaser text, often a plant personality quote
   - CTA pill button: "Daily Tend →"
5. **Plant cards list** — Scrollable vertical list of user's plants
   - Each card: plant name (display font) + latin name (caption) + mood pill
   - Cards are white with border, left-aligned content
   - Tap → Plant Detail
6. **Bottom nav** — 4 text tabs, Home is active

**Behavioral Notes:**
- Pull-to-refresh updates mood calculations
- If no plants added yet → empty state with illustration + "Add your first plant" CTA
- Hero card mood color reflects the plant that needs the most attention
- Greeting changes by time of day (morning/afternoon/evening)

### 4.2 Plant Detail Screen

**Purpose:** Everything about one plant. The screen changes color based on mood.

**Layout:**
1. **Full-bleed mood color background** covering the top 40% of screen
2. **Back arrow** (top left) + **overflow menu** (top right) — white
3. **Plant name** — display font, large (24–32px), white
4. **Latin name** — caption, white at 50% opacity
5. **Plant personality quote** — accent italic, white at 50% ("I need humidity, not vibes.")
6. **Mood card** — rounded card overlapping the color/white boundary
   - Mood name in display font
   - Care instruction in body text
   - "Last tended: 2 days ago" in mono label
7. **Action buttons row** — "Tend Now" primary pill + "Water" / "Mist" / "Rotate" secondary pills
8. **Care summary cards** — Grid of small cards showing light/water/soil/humidity/temp
9. **Tabs or segmented control:** Overview | Growth Log | Notes

**Behavioral Notes:**
- The entire top section is the mood color — this is the signature visual
- Swiping left/right navigates between plants in the collection
- "Tend Now" opens the Daily Tend flow for this plant
- Growth Log tab shows photo timeline
- Long-press on mood pill → explanation of how mood was calculated

### 4.3 Daily Tend Screen

**Purpose:** Checklist of today's care tasks for one plant (or all plants if accessed from Home hero card).

**Layout:**
1. **Screen title:** "Daily Tend" in mono label
2. **Plant name** in display font
3. **Task checklist** — each task is a card:
   - Checkbox (circle, not square — iOS style)
   - Task name: "Water deeply" / "Mist leaves" / "Rotate quarter turn"
   - Estimated effort: mono label "~30 sec"
   - Checking off → satisfying scale animation + mood pill updates
4. **"Reading the Leaves" prompt** — at bottom, accent italic, a daily plant fact or journal prompt
5. **"All done" CTA** — appears when all tasks checked, confirms tending

**Behavioral Notes:**
- Completing all tasks triggers a mood recalculation
- If the plant has been neglected → extra tasks appear (e.g., "Check for pests")
- "Reading the Leaves" rotates daily — never the same prompt twice in a row

### 4.4 Growth Log Screen

**Purpose:** Visual timeline of a plant's journey. Photos + mood history.

**Layout:**
1. **Monthly photo grid** — 1 photo per month, square thumbnails in a grid
2. **Mood timeline** — horizontal colored bar showing mood over time
3. **Unfurl Moments** — highlighted entries where something special happened
4. **"Add Photo" CTA** — monthly photo prompt

**Behavioral Notes:**
- Photo analysis (future): Vision AI compares monthly photos to detect growth, leaf health, new leaves
- Empty state: "Take your first photo to start tracking [plant name]'s journey"

### 4.5 Unfurl Moments Screen

**Purpose:** Celebration! A plant milestone happened.

**Layout:**
- Full-screen color-blocked celebration
- Large display text: "New leaf!" or "First bloom!" or "Back from the brink!"
- Accent italic subtitle with a fun fact about this milestone
- Background: mood color (usually Glowing purple)
- "Save to Collection" CTA
- Subtle confetti or particle animation

**Behavioral Notes:**
- Triggered automatically when conditions are met
- Can also be browsed from Growth Log
- These are the "shareable moments" — designed to be screenshot-worthy

### 4.6 Plant Library (Greenhouse)

**Purpose:** Browse all plants in the database. Research tool.

**Layout:**
1. **Search bar** — sticky top, rounded, placeholder "Search plants..."
2. **Category filters** — horizontal scroll pills (Tropical, Succulents, Herbs, Low Light, Pet Safe, etc.)
3. **Plant grid** — 2-column grid of plant cards
   - Each card: plant name + latin name + key trait pills (e.g., "Low light" "Easy care")
   - Tap → Plant info sheet (not detail — they haven't added it yet)
4. **"Add to My Plants" CTA** on each info sheet

### 4.7 Onboarding (First Run)

**Purpose:** 3–4 screens to set up. Fast, delightful, no account required.

**Flow:**
1. **Welcome** — "unfurl" wordmark, tagline, full-bleed hero color bg. "Let's go" CTA.
2. **Add your first plant** — Search or browse to pick a plant. "I'll add more later" skip option.
3. **Set your rhythm** — "How often do you want to be reminded?" Simple selector: Daily / Every other day / Weekly.
4. **You're in** — Celebration screen, first plant shown with Glowing mood. "Start tending" CTA → Home.

**Behavioral Notes:**
- No account creation — local storage only
- Takes < 60 seconds
- Each screen has a botanical illustration and the display font used prominently
- Progress dots at top (not numbered steps)

### 4.8 Settings / Me Screen

**Purpose:** Preferences and profile.

**Content:**
- Profile section: name, notification preferences
- Display: light/dark mode toggle
- Data: export/import plant data
- Reminders: notification timing
- About: version, credits, "Made in Lisbon 🌱"
- Standard iOS grouped table layout (rounded card groups)

---

## 5. Tone of Voice

### How Unfurl Speaks

**Personality:** A knowledgeable friend who happens to be brilliant with plants. Not a textbook, not a baby-talking app.

| Do | Don't |
|----|-------|
| "Bright spot, no direct sun — think reading nook, not beach day" | "Requires 10,000–20,000 lux of filtered photosynthetically active radiation" |
| "Water when the top inch feels dry" | "WATER IMMEDIATELY OR YOUR PLANT WILL DIE" |
| "Soil's looking dry 2 inches down. Time for a deep drink." | "Substrate moisture deficit detected. Initiate hydration protocol." |
| "Purifying your air. You're welcome." (Snake Plant voice) | "This plant has air-purifying properties." |

### Plant Personality Voices

Each plant species gets a personality archetype. The personality speaks in first person in quotes, always in the accent italic font.

**Examples:**
- **Monstera:** Dramatic diva — "A new leaf? Oh, you're welcome for the content."
- **Snake Plant:** Unbothered minimalist — "Purifying your air. You're welcome."
- **Fern:** Needy artist — "I need humidity, not vibes."
- **Pothos:** Chill surfer — "Oh, you remembered me. Cool."
- **Cactus:** Desert philosopher — "I've been fine for three weeks. Relax."
- **Fiddle Leaf Fig:** High-maintenance influencer — "Was that a draft? I felt a draft."

### Reading the Leaves Prompts

Daily micro-content: a plant fact, care tip, or reflective journal prompt. Delivered in accent italic at the bottom of the Daily Tend screen.

**Examples:**
- "Monstera leaves develop holes (fenestrations) to let wind pass through without snapping the leaf. Adaptation is beautiful."
- "Roots grow toward water in total darkness. They just... know."
- "When was the last time you checked the bottom of a pot for root escape?"

---

## 6. Data Model (Simplified)

### Plant (from library)
```
{
  id: "monstera-deliciosa",
  common_name: "Monstera",
  latin_name: "Monstera deliciosa",
  personality: "dramatic-diva",
  category: ["tropical", "low-light-tolerant"],
  care: {
    water_frequency_days: 7,
    light: "bright-indirect",
    humidity: "medium-high",
    soil_mix: "chunky-aroid",
    temperature: { min: 18, max: 30, unit: "C" },
    toxic_to_pets: true
  },
  fun_facts: [...],
  personality_quotes: {
    glowing: "A new leaf? Oh, you're welcome for the content.",
    settled: "Just thriving. No big deal.",
    parched: "My soil is a desert and I'm writing my farewell letter.",
    wilting: "This is your fault and we both know it.",
    dormant: "Shh. I'm sleeping. Come back in spring."
  }
}
```

### UserPlant (personal collection)
```
{
  id: "uuid",
  plant_id: "monstera-deliciosa",
  nickname: "Monty",
  added_date: "2026-01-15",
  mood: "settled",
  last_tended: "2026-02-28",
  photos: [{ date: "2026-02-01", url: "..." }],
  unfurl_moments: [{ date: "2026-02-20", type: "new-leaf", note: "..." }],
  tend_history: [{ date: "2026-02-28", actions: ["watered", "misted"] }]
}
```

---

## 7. Figma Make Style Prefix

**Paste this block before every screen prompt:**

```
STYLE CONTEXT — Unfurl Plant Care App

Platform: iOS PWA (390×844px viewport). Must feel native iOS — use safe areas, large titles, bottom nav, bottom sheets, no browser chrome.

Typography:
- Display: [FONT TBD — use Caprasimo or Sigmar as placeholder] — for wordmark, hero titles, plant names
- Accent: Bonny Italic or Fraunces Italic — for plant personality quotes, tagline, lore
- Body: DM Sans 400/500/600 — all UI text, descriptions, instructions
- Mono: Space Mono uppercase, 2px letter-spacing — labels, timestamps, nav items, metadata

Colors (Fever Dream palette):
- Hero/Primary: #A23DE8 (grape purple)
- Secondary: #B8FF4A (acid lime green)
- Accent 1: #E84890 (flamingo pink)
- Accent 2: #2895A8 (deep teal)
- Accent 3: #F0C858 (honey yellow)
- Surface light: #F8F3E8 (warm cream)
- Surface dark: #1E1A16 (warm black)
- Card: white with 1px rgba(0,0,0,0.06) border
- Text: #1E1A16 on light, #F8F3E8 on dark

Plant moods map to colors:
- Glowing = #A23DE8 (purple) — thriving
- Settled = #B8FF4A (lime) — doing great
- Parched = #2895A8 (teal) — needs water
- Wilting = #E84890 (pink) — needs urgent help
- Dormant = #F0C858 (honey) — seasonal rest

Components:
- Cards: 20px border-radius, no shadow, 1px border, 16px padding
- Buttons: fully rounded pills (border-radius: 50px), 10px 24px padding
- Mood pills: 6px dot + mono label, mood color at 8% bg
- Bottom nav: 4 text tabs (Home, Plants, Greenhouse, Me), Space Mono 7px uppercase
- Bottom sheets: 24px top radius, 36px drag handle, max 85vh
- Icons: 1.5px stroke, rounded caps, 24px grid, outline only

Layout:
- 20px horizontal padding
- iOS safe areas: 54px top, 34px bottom
- Large title pattern: 34px bold → collapses to 17px on scroll

Tone: Friendly, knowledgeable, never condescending. Plants have personality voices in italic quotes. Humor welcome, jargon not.
```

---

## 8. Screen-by-Screen Prompts for Figma Make

### Prompt: Home Screen
```
Create a Home/Today screen for the Unfurl plant care app.

[Paste Style Context above]

Screen content (top to bottom):
1. Status bar (54px safe area)
2. "unfurl" wordmark — display font, grape purple, left-aligned, 44px
3. "Good morning, Belle" — accent italic, 40% opacity
4. Hero card — grape purple (#A23DE8) bg, rounded 16px, white text:
   - "3 plants glowing" in display font 18px
   - "Your Monstera unfurled something new" body text
   - "Daily Tend →" pill button: acid lime bg, dark text
5. Plant cards vertical list (3 cards visible):
   - Card 1: "Monstera" / "Monstera deliciosa" / Glowing pill (purple)
   - Card 2: "Snake Plant" / "Sansevieria trifasciata" / Settled pill (lime)
   - Card 3: "Fern" / "Nephrolepis exaltata" / Wilting pill (pink)
6. Bottom nav: Home (active, purple), Plants, Greenhouse, Me
```

### Prompt: Plant Detail — Glowing
```
Create a Plant Detail screen showing a plant in "Glowing" mood.

[Paste Style Context above]

Screen content:
1. Top 40% is full-bleed grape purple (#A23DE8)
2. Back arrow top-left, overflow dots top-right (both white)
3. "Monstera" in display font, white, 28px
4. "Monstera deliciosa" caption, white 50% opacity
5. "A new leaf? Oh, you're welcome for the content." — accent italic, white 45% opacity
6. White card overlapping purple/cream boundary:
   - "Glowing" in display font
   - "Everything's thriving. Your last watering was perfectly timed." body text
   - "Last tended: 2 days ago" in mono label
7. Action row: "Tend Now" primary pill + "Water" "Mist" secondary pills
8. Care grid: 2×3 grid of small cards (Light, Water, Soil, Humidity, Temp, Toxicity)
```

### Prompt: Plant Detail — Wilting
```
Same layout as Glowing but with flamingo pink (#E84890) as the mood color.

Plant: "Fern Baby"
Quote: "I need humidity, not vibes."
Mood card: "Wilting" — "Mist daily and move away from the heater. Check soil moisture."
CTA: "Mark as Tended" pill button — dark bg, white text
```

### Prompt: Daily Tend
```
Create a Daily Tend checklist screen.

[Paste Style Context above]

Screen content:
1. "DAILY TEND" in Space Mono label at top
2. "Monstera" in display font, 24px
3. 3 task cards, each with:
   - Circle checkbox (empty = outline, checked = filled with brand color)
   - Task name: "Water deeply" / "Wipe leaves" / "Check for new growth"
   - Time estimate in mono: "~30 SEC" / "~1 MIN" / "~30 SEC"
4. After tasks, a divider
5. "Reading the Leaves" section:
   - Mono label: "READING THE LEAVES"
   - Accent italic text: "Monstera leaves develop holes to let wind pass through without snapping the leaf. Adaptation is beautiful."
6. "All Done" primary pill button at bottom (disabled until all checked)
```

### Prompt: Onboarding — Welcome
```
Create the first onboarding screen.

[Paste Style Context above]

Full-bleed grape purple (#A23DE8) background.
Centered content:
1. "unfurl" wordmark in display font, white, 48px, centered
2. "Tend daily. Watch it unfurl." in accent italic, white 60% opacity
3. Large botanical leaf illustration (tone-on-tone, lighter purple, low opacity)
4. "Let's go" pill button at bottom — acid lime bg, dark text, full width minus 40px padding
5. Progress dots: 1 of 4, centered below button
```

---

## 9. Animation & Micro-Interactions

| Interaction | Animation |
|-------------|-----------|
| Card tap | Scale 0.97 → spring back, 150ms |
| Button press | Scale 0.95, darken bg 10%, 100ms |
| Mood change | Crossfade background color, 400ms ease |
| Task checked | Checkbox fills with color, checkmark draws in (stroke animation), card briefly glows |
| Pull to refresh | Rubber band overscroll, spinner appears |
| Screen transition | Slide from right (push), slide from bottom (modal) |
| Unfurl Moment | Scale up from center, subtle particle burst |
| Bottom sheet | Slide up with spring easing, scrim fades in |
| Nav tab switch | Crossfade content, active label color transition |

---

## 10. Open Questions / Not Yet Locked

- [ ] **Display font** — Final choice between Bagel Fat One, Caprasimo, Sigmar, Fredoka (Round 7 in progress)
- [ ] **Palette variation** — OG Fever Dream vs Berry Shift vs Warm Shift vs Burgundy Mix
- [ ] **Dark mode as default?** — The acid lime on dark is extremely striking. Consider dark-first.
- [ ] **Plant database scope for V1** — How many plants? 20 starter? 50? 100?
- [ ] **Photo feature V1 inclusion** — Include monthly photo grid or defer to V2?
- [ ] **Push notifications copy** — Notification text style guide needed
- [ ] **Onboarding illustration style** — SVG line art or flat color shapes?
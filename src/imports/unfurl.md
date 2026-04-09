🗂️  
Add cover  
Add comment  

# Unfurl

## Unfurl’s purpose

The obvious answer is "help people remember to water their plants." Every plant app does that. Reminders are a solved problem. The real jobs are deeper:

**Job 1: "Help me become the kind of person who keeps plants alive."**  
This is an identity job. The user doesn't just want a living Monstera. They want to be someone who nurtures things. The plant is a proxy for a broader aspiration about care, consistency, and noticing small changes. Unfurl's job is to build that identity, not just send push notifications.

**Job 2: "Make me feel connected to something that's growing."**  
Modern digital life is fast and disposable. Plants grow slowly and reward patience. The app should create a relationship between the user and each plant. One that deepens over months and feels different from every other ephemeral app interaction. If the user forgets about the app for 3 weeks, the emotional tug of a wilting plant personality should pull them back.

**Job 3: "Give me a reason to slow down for 2 minutes a day."**  
This is the Headspace job. The daily tend isn't about optimal plant hydration. It's a micro-ritual. A pause. The app succeeds when the user looks forward to the tend moment, not when they remember to do it.

**Job 4: "Connect me to other people through a shared, slow practice."**  
Plant people recognize each other. There's an existing subculture (plantfluencers, propagation swaps, r/houseplants, plant-shop-as-third-place). Unfurl should tap this social fabric without recreating a social media feed. The Animal Crossing model. Visiting friends' spaces, leaving small tokens. Maps better than an Instagram-style timeline.

---

## What Today's Plant Apps Get Wrong

| Current Category Pattern | Why It Fails | Unfurl's Reframe |
|---|---|---|
| Reminder-based care scheduling | Creates dependency, not knowledge. User never learns the plant's rhythm. | Build memorization through observation, not alarms |
| Static plant encyclopedias | No relationship. Plant data is free on Google. | Plant knowledge unlocks progressively as you care. The reward IS the knowledge |
| Photo-logging as the core loop | Boring for daily use. Who photographs their pothos every day? | Photos are monthly milestones, not the daily loop. The daily loop is the tend ritual. |
| Gamification as badges bolted onto a utility | Badges without emotional stakes feel hollow | Achievements emerge from the plant relationship. "Recovery Specialist" has emotional weight because you actually saved a wilting fern. |
| Social features = post-your-plant feed | Just another content creation pressure | Social = visiting a friend's greenhouse and leaving a note. Zero content creation. All auto-generated from real care. |

---

## The Experience Differentiator

Every screen should pass this test: "Does this feel like interacting with a living thing, or checking a database?" If it feels like a database, it's wrong.

The three sensory pillars of every Unfurl screen:

1. **Color that shifts.** The app subtly shifts shade, tint, saturation, and brightness based on plant mood. It stays inside one base palette. No full theme swaps, no totally different worlds.  
2. **A voice that speaks.** Plants have personalities. Their quotes are everywhere. They're funny, dramatic, and specific.  
3. **Time that matters.** Streaks, progressive unlocks, seasonal events. The app knows what time it is, what season it is, and how long you've been caring.

---

## 1. Current State Audit

### What's Built (from Figma Make Inspection)

**Screens:**  
OnboardingScreen, AuthScreen + AuthGate, HomeScreen, MyPlantsScreen, PlantDetailScreen, DailyTendFlow, AddPlantFlow, PlantStore, JournalScreen, MeScreen, StatsScreen

**Components:**  
BottomTabs, MoodPill, CategoryPill, PlantIcon, GamificationWidgets

**Data:**  
speciesDatabase.ts, plantData.ts, gamification.ts, authStore.ts

**Design System:**  
theme.css (Fever Dream tokens), fonts.css, design-tokens.md, theme-setup.css

### Gap Analysis

| Area | Current | Target | Gap |
|---|---|---|
| Emotional resonance | Functional UI | Living, mood-shifting world | Full-bleed color blocking, atmosphere system, personality quotes integrated everywhere |
| Daily habit | Checklist | Mindful ritual with discovery | Sequential tasks, breathing intro, knowledge drops, bonus challenges |
| Progression | Basic gamification widgets | Deep, non-linear discovery | Progressive plant personality unlock, Unfurl Moments that arrive unpredictably |
| Social | None | Greenhouse visiting + gentle feed | Friend connections, visiting galleries, guestbook, activity feed |
| Identity | Settings page | "Plant Parent Passport" | Leveling system, achievement grid, Strava-style stats, shareable profile cards |
| Temporal awareness | Static | Season-aware, time-of-day-aware | Seasonal events, greeting shifts, dormancy awareness, limited challenges |

---

## 2. The Tend Loop. Core Behavioural Architecture

### The Primary Cycle

This is the engine. Everything else hangs off it.

OPEN APP  
↓  
HOME: See the world (atmosphere shifts, hero card, quick-tend row)  
↓  
CHOOSE: Which plant needs me?  
↓  
TEND: Sequential tasks → breathing intro → care actions → knowledge drop  
↓  
REWARD: Streak updates, XP, possible Unfurl Moment  
↓  
CLOSE: Feel good. Come back tomorrow.

**Design principle:** The loop should take 90 seconds to 3 minutes. Never more. If the user wants to go deeper (journal, profile, greenhouse, friends), those are elective. Never required for the core loop.

### Secondary Cycles

These orbit the primary cycle and activate at different cadences:

| Cycle | Cadence | Trigger | Depth |
|---|---|---|---|
| Daily Tend | Every day | Open app → hero card | 90 sec. 3 min |
| Weekly Audit | Sunday | "Sunday Audit" card on home | 5 min guided review |
| Monthly Photo | Monthly | Push notification + home card | 2 min (one photo per plant) |
| Unfurl Moment | Unpredictable | Behavior thresholds met | 15 sec celebration |
| Seasonal Shift | Quarterly | Calendar trigger + home card | 5. 10 min deep review |
| Greenhouse Visit | Social trigger | Friend shares link / feed activity | 2 min browsing + optional note |

### State Machine. Plant Mood

┌──────────┐  
            ┌───────│ GLOWING  │◄──── consistent excellent care (7+ days Settled)  
            │       └──────────┘  
            │ neglect (3+ days     ▲ recovery (tend  
            │ no tending)          │ consistently 5 days)  
            ▼                      │  
       ┌──────────┐          ┌──────────┐  
       │ SETTLED  │◄────────►│ PARCHED  │  
       └──────────┘          └──────────┘  
            │ missed by 2+ days    │ neglect continues  
            │                     │ (5+ more days)  
            ▼                     ▼  
       ┌──────────┐          ┌──────────┐  
       │ DORMANT  │          │ WILTING  │  
       └──────────┘          └──────────┘  
       (seasonal/manual)     (urgent. can recover  
                              if tended within 7 days)

**Mood Calculation Inputs:**
- Days since last tend action  
- Tend consistency (rolling 14-day adherence %)  
- Seasonal modifiers (tropicals slow in winter → more forgiving)  
- Species hardiness (cactus degrades slower than fern)  
- Environmental factors (if user logs "traveled" → pause degradation)

---

## 3. Screen-by-Screen Experience Architecture

## 3.1 Home. "The Living Dashboard"

**Concept:** You open the app and immediately feel how your plants are doing before reading a single word. The atmosphere tells you.

### Atmosphere System
The home screen background isn't static. It responds to the collective mood of your plants through subtle shade shifts and overlays within a single base palette.

**Rules:**
- Keep one base palette. Mood changes are expressed via tint, warmth, saturation, and brightness. Not a full palette swap.
- Avoid cross-hue gradients that read like a new theme. Gradients can exist, but should be same-hue or closely related shades.
- Let particles, motion, and density do most of the emotional work.

**Collective State treatments:**

**Mostly Glowing/Settled**
- Background Treatment: Base surface with a slightly warmer, brighter tint. A faint same-family highlight near the top.  
- Particles: Slow-floating leaf shapes, upward drift, 3. 4 visible  
- Mood: Calm, thriving

**Mixed moods**
- Background Treatment: Base surface with slightly reduced saturation and contrast. Neutral, steady  
- Particles: Fewer particles, slower  
- Mood: Steady, needs attention

**Mostly Parched/Wilting**
- Background Treatment: Base surface with a subtle dimmer or warmer tint shift. No dramatic hue shifts  
- Particles: No particles  
- Mood: Quiet urgency

**All Glowing**
- Background Treatment: Base surface with a faint shimmer or aurora-like overlay, but staying within the same hue family. No Grape to Lime style swaps  
- Particles: More particles, faster, include tiny sparkle dots  
- Mood: Celebration mode

The atmosphere is subtle. Felt more than seen. It should never overwhelm the content.

### Layout (top → bottom)

1. **Header Row (fixed)**
- Left: "unfurl" wordmark in display font, Grape Soda, 28px  
- Right: Streak pill. "🔥 12" in Space Mono 10px, Tar bg, Oat Milk text, 50px pill, border-radius 50px  
- Tap streak → bottom sheet with: current streak, longest ever, streak freeze availability (1 per week), streak calendar (7-day grid showing tended/missed)

2. **Greeting**
- "Good morning, Belle" in accent italic, Tar at 40% opacity  
- Changes by time: morning (5am. 12pm), afternoon (12pm. 5pm), evening (5pm. 9pm), night (9pm. 5am)  
- Seasonal modifier: first day of each season adds "Happy spring 🌱" / "Summer solstice ☀️" / "Autumn equinox 🍂" / "Winter solstice ❄️"

3. **Season Bar**
- Full width, 32px height, Tar bg at 4% opacity  
- "SPRING • Growth season . watch for new leaves" in Space Mono 8px, center-aligned, Tar at 30%  
- Updates quarterly. Contains a seasonally relevant one-liner of actual care advice.

4. **Hero Moment Card**  
This is the single most important element on the screen. It surfaces the most narratively interesting thing happening right now. Priority logic:

| Priority | Condition | Card Content | Color |
|---|---|---|---|
| 1 (highest) | Plant in Wilting mood | "[Plant] needs you" + personality quote + "Tend Now →" CTA | Flamingo bg |
| 2 | Plant in Parched mood | "[Plant] is thirsty" + personality quote + "Water →" CTA | Deep Teal bg |
| 3 | Unfurl Moment triggered | Celebration mini-card . "[Plant] grew a new leaf!" + "See Moment →" | Grape Soda bg |
| 4 | Streak milestone today | "30-day streak! 🔥" + streak fact | Acid Lime bg, Tar text |
| 5 | Plant just became Glowing | "[Plant] is glowing" + personality quote | Grape Soda bg |
| 6 (lowest) | All plants ok | Reading the Leaves daily prompt | Tar bg at 6%, Tar text |

Card specs: full width (minus 40px padding), 16px border radius, 18px internal padding, display font heading 18px, body 14px, accent italic for personality quotes, CTA as pill button.

5. **Quick Tend Row**
- Horizontal scroll, 56px tall  
- Each item: 44px circle with PlantIcon centered, 6px gap, plant name in 8px Space Mono below  
- If plant needs tending today → normal opacity, subtle pulsing ring in mood color (2px, 80% opacity)  
- If already tended → 40% opacity overlay + small 14px lime checkmark circle at bottom-right  
- Tap → navigates to that plant's Daily Tend screen  
- If ALL plants tended → row shows "All tended today ✓" centered text instead of circles

6. **Plant Cards List**
- Vertical scroll, 12px gap between cards  
- Each card: white bg, 16px border radius, 1px border rgba(0,0,0,0.06), 14px padding  

Card internal layout:

┌────────────────────────────────────┐  
│  [PlantIcon 40px]  Plant Name      │  ← display font 16px  
│                    Latin name      │  ← caption 11px, 35% opacity  
│                    [MoodPill]      │  ← existing component  
│                                    │  
│  ████████████████████████████████  │  ← 7-day mood history bar  
└────────────────────────────────────┘

**7-Day Mood History Bar:**
- 3px height, full card width (minus padding), 4px border-radius  
- 7 segments, each 1/7th of the bar width, no gap  
- Each segment colored by that day's mood color  
- Today is rightmost segment  
- Missing days (before plant was added) → Tar at 6% opacity  
- This gives instant visual read: solid lime bar = great week, mixed colors = volatile, pink segments = trouble

7. **Bottom Nav**
- 4 tabs: Home (active), Plants, Greenhouse, Me  
- Space Mono 7px uppercase, 2px letter-spacing  
- Active: Grape Soda, full opacity  
- Inactive: Tar at 25%  
- Height: 52px + safe-area-bottom  
- Separator: 1px solid Tar at 6%  
- No icons in V1. Text only. Clean and brand-forward.

---

## 3.2 Plant Detail. "The Color World"

**Concept:** Entering a plant detail screen should feel like stepping into that plant's world. Mood influences the atmosphere through subtle tinting, overlays, and micro-motion. The UI stays within a single base palette.

### The Mood Transition
The screen is divided into two zones: the mood zone (top 45%) and the content zone (bottom 55%). As the user scrolls, the mood zone collapses like an iOS large title pattern. The mood treatment compresses into the nav area as a subtle tinted strip or soft background tint. Not a full-bleed color takeover.

### Mood Zone (Top 45%. ~380px)

Background: base surface with a mood-tinted overlay (about 6% to 12% opacity). Optional same-family gradient wash. Edge-to-edge is fine, but keep it restrained.  
Content layered on top uses existing text hierarchy and the mood pill as the primary mood anchor.

┌──────────────────────────────────────┐  
│  ← (back)                    ⋯       │  ← icons, 44px tap targets  
│                                      │  
│  Monstera                            │  
│  Monstera deliciosa                  │  
│                                      │  
│  "A new leaf? Oh, you're             │  
│   welcome for the content."          │  
│                                      │  
│        ┌────────────────────┐        │  
│        │   ● Glowing        │        │  
│        │   12 days          │        │  
│        └────────────────────┘        │  
│                                      │  
│  Last tended: yesterday              │  
└──────────────────────────────────────┘

**Mood-Specific Atmospheric Touches:**
- Glowing (Grape). Add a soft highlight bloom behind the mood pill. Same-family, low opacity. Implies luminosity.  
- Settled (Lime). Clean. No extra effects. Confidence = restraint.  
- Parched (Teal). Two or three very faint, thin wavy horizontal lines across the bottom of the mood zone at low opacity, suggesting water.  
- Wilting (Flamingo). A very subtle slow pulse on the mood pill. Scale 1.0 to 1.02 over 2 seconds, looping. Like a heartbeat. Creates gentle urgency without alarm.  
- Dormant (Honey). Slightly more whitespace. The entire zone feels quieter. Personality quote swaps to something sleepy. Lower contrast overall.

### Content Zone (Below Mood Zone)

Background: Oat Milk. Scrolls under the mood zone.

A. **Action Buttons Row**
- Primary: "Tend Now" pill. Tar bg, Oat Milk text, DM Sans 600 14px  
- Secondary pills (smaller): "Water" "Mist" "Rotate" "Photo". 1px Tar border, Tar text  
- Horizontal scroll if more than 3 secondary actions  
- 8px gap between pills, 20px horizontal padding

B. **Care Rhythm Ring**  
A circular visualization that communicates care cadence intuitively.

╭───────────╮  
   ╱   7 days    ╲  
  │    ●          │        ← current position on the ring  
  │  WATER        │        ← care type in center  
  │  in 2 days    │        ← countdown  
   ╲             ╱  
    ╰───────────╯

- 120px diameter circle, 6px stroke in Deep Teal for water  
- Fill represents progress through cycle. Like a timer ring  
- Center text: care type label (Space Mono 8px) + countdown (DM Sans 600 16px)  
- Tap to expand into bottom sheet with full care schedule details

C. **Plant Knowledge Section (Progressive Unlock)**  
This is the Pokédex system. Content unlocks based on care duration.

| Tier | Unlock | Content | Visual |
|---|---|---|---|
| 🌱 Seedling | Day 1 | Basic care: light, water, soil, toxicity | Always visible, info cards |
| 🗣️ Voice | Day 7 | Personality quotes across all moods | Quotes appear in mood zone |
| 🌍 Origins | Day 30 | Native habitat, altitude, climate, wild behavior | Illustrated card with habitat description |
| 🔬 Deep | Day 90 | Air purification, growth rate, propagation, cultural significance | Expandable detail cards |
| 🏆 Mastery | Day 180 | "You've mastered [plant]". full entry complete | Celebratory Unfurl Moment + badge |

Show unlocked tiers expanded. Show next locked tier as teaser: "🔒 Origins . Keep tending for 23 more days to unlock" with progress bar. Hide tiers beyond the next locked one.

D. **Unfurl Collection (Per-Plant Badges)**
2-column grid, 8px gap. Each badge: 76px square card.  
Earned: full color bg, white icon, badge name Space Mono 8px.  
Locked: Tar at 4%, "?" icon at 15%, name at 20%.

Badges: "First Tend", "One Week", "First Photo", "Monthly Regular", "Crisis Averted", "Glowing Achievement", "Quarter Century" (90 days), "Plant Master" (180 days).

E. **Growth Log Preview**  
Horizontal scroll of monthly photo thumbnails (64px squares, 12px border-radius). If empty: "📸 Take your first photo" card.

F. **Notes Section**  
Free-form textarea. Tar bg at 3%, 12px border-radius, DM Sans 14px. "Where I bought it, why I love it, that time it almost died."

---

## 3.3 Daily Tend. "The Ritual"

**Concept:** Headspace meets Tamagotchi. Not a checklist. A micro-ritual of attention and care.

### Flow Architecture

ENTER  
↓  
Phase 1: ARRIVE (3 seconds)  
Breathing circle + "Take a moment with Monstera"  
↓  
Phase 2: TEND (30. 90 seconds)  
Sequential task cards, one at a time  
↓  
Phase 3: DISCOVER (10 seconds)  
Knowledge Drop. plant fact or Reading the Leaves prompt  
↓  
Phase 4: CELEBRATE (5 seconds)  
Streak update + mood shift preview  
↓  
[30% chance] Phase 5: BONUS (optional)  
Bonus challenge card. skippable  
↓  
EXIT → back to Plant Detail or Home

### Phase 1: Arrive
Full-screen base background with a subtle mood-tinted overlay (about 6% to 12% opacity). Center: circle (80px) breathes to 120px over 1.5s, contracts back. Repeats once. Below: "Take a moment with [Plant Name]" in accent italic, white 60%. After 3s: fade to first task. Tap to skip.

### Phase 2: Tend
One task card at a time. Base background with the same subtle mood-tinted overlay. Mood is reinforced via the mood pill, icon accents, and micro-motion. Not full-screen solid mood fills. Card content:

┌──────────────────────────────────┐  
│                                  │  
│  💧                              │  ← icon 32px, white  
│     Water deeply                 │  ← DM Sans 600 18px, white  
│     Let water run through        │  ← DM Sans 400 14px, white 50%  
│     the drainage holes           │  
│     ~30 SEC                      │  ← Space Mono 8px, white 25%  
│     ┌────────────────────────┐   │  
│     │       ○ Done            │   │  ← pill, white bg 15%, white text  
│     └────────────────────────┘   │  
│     1 of 3                       │  ← progress dots  
└──────────────────────────────────┘

On "Done": card scales 0.95 + fades left (250ms), next slides from right (250ms spring).

### Phase 3: Knowledge Drop
Bg shifts to Tar. Card: Grape Soda at 8% bg. "🌿 READING THE LEAVES" Space Mono 8px Grape Soda. Fact in accent italic 16px, Oat Milk. "Related to: your [Plant]" DM Sans 12px, Oat Milk 30%. "Continue →" Acid Lime pill.

Knowledge drops are contextual. Connected to the plant, the action, or the season. Never random trivia.

Categories: species lore, care science, cultural significance, observation prompts, seasonal advice.

### Phase 4: Celebrate
Tar bg. "All tended! 🌿" display font 24px Acid Lime. "🔥 N-day streak" Space Mono 12px Oat Milk 50%. If mood changed: "Parched → Settled 🎉" in Acid Lime. Auto-advances 3s.

### Phase 5: Bonus (30% chance)
Honey at 10% bg, 1px dashed Honey border. "BONUS CHALLENGE" Space Mono 8px Honey. Challenge + action button + "Maybe later" skip link.

Examples:
- "📸 Take a close-up of the newest leaf" → camera → Growth Log  
- "🔍 Count the total leaves" → number input → notes  
- "🔄 Rotate 90° clockwise" → confirmation tap  
- "✍️ One sentence about how it looks today" → text input → journal  
- "🌡️ Touch the soil: dry, damp, or wet?" → 3-option selector

---

## 3.4 Greenhouse. "The Digital Garden Gallery"

Concept: A curated view of your collection that doubles as a sharable gallery. When friends visit, this is what they see. Styled more like an art gallery than a plant list.

Access: Greenhouse tab in bottom nav.

Gallery Layout:  
Masonry-style 2-column grid. Organic, Pinterest-like. Each card has a 4px left border in mood color, white bg, 14px border-radius, 12px padding. Content: plant name (display font 15px), mood pill, personality quote (accent italic 12px, Tar 40%). If photo exists: thumbnail at top. Cards vary in height.

Share: 🔗 icon → bottom sheet with link, "Copy link" button, "Allow guestbook notes" toggle.

Guestbook: Below plants. "GUESTBOOK" divider. Entries: visitor name (DM Sans 600), note (DM Sans 400 italic), timestamp (Space Mono 8px Tar 25%). Notes are short (140 char max).

Visitor Experience (read-only via shared link):  
Same gallery. Tap plant → mood + quote + care basics. "Leave a note" button. Simple name + text input. No account required.

---

## 3.5 Plant Pals. "The Gentle Feed"

Concept: Not a social media feed. A slow, auto-generated activity stream. Like postcards, not a timeline.

Access: Card on home: "🌿 2 friends had plant moments today" → Plant Pals screen.

Feed Card Types:

| Type | Example | Accent |
|---|---|---|
| Achievement | "Luna earned 'Recovery Specialist'" | Grape Soda |
| Milestone | "Jake's Monstera hit Glowing for 14 days" | Acid Lime |
| New Plant | "Maya added a Fiddle Leaf Fig" | Deep Teal |
| Streak | "Tom is on a 50-day streak 🔥" | Honey |
| Plant Quote | "Luna's Snake Plant: 'Three new shoots. I barely tried.'" | Flamingo |

Interactions: "🌱 Nice!" single-tap reaction (turns Acid Lime). "Visit →" opens greenhouse. No comments. No replies. Deliberately NOT a conversation space.

Why no comments: Comments create obligation. "Nice!" is zero-pressure acknowledgment. Preserves the slow feeling.

Connection Model: Share unique link → mutual acceptance → see each other's feed. Max 20 connections. All feed items auto-generated from real care actions. Nobody has to "post" anything.

---

## 3.6 Unfurl Moments. "The Celebration Engine"

Trigger Categories:

| Category | Examples | Frequency |
|---|---|---|
| Care Milestones | First tend, 50th watering | Every few weeks |
| Mood Achievements | First Glowing, all plants Settled+ | Monthly-ish |
| Recovery Stories | Wilting → Settled (powerful) | When earned |
| Knowledge Unlocks | Voice unlocked (7d), Mastery (180d) | At thresholds |
| Streak Milestones | 7d Seedling, 30d Green Routine, 100d Centurion, 365d Year of Growth | At milestones |
| Social Moments | First visitor, 10 guestbook notes | Socially triggered |
| Seasonal | Spring equinox, plant anniversary | Calendar-based |

Celebration Screen:  
Full-screen overlay, Grape Soda bg, scale-in from center (200ms spring).

Particles: 25 small circles (3. 5px), white/Acid Lime/Honey, floating upward, slight horizontal drift. CSS animation.

Center: milestone title (display font 36px white), description (DM Sans 16px white 70%), personality quote (accent italic 14px white 40%).

CTAs: "Save to Collection" (Acid Lime pill) + "Share" (white 1px border pill). "Dismiss" text link (white 30%).

The Key Insight: You can't grind toward Unfurl Moments. They appear when conditions are met naturally. This rewards genuine engagement, not addiction.

---

## 3.7 Me / Profile. "The Plant Parent Passport"

Identity Header:  
Level title (display font 28px Grape Soda) + level number (Space Mono). XP progress bar. "2,340 / 3,000 XP".

XP Economy:

| Action | XP |
|---|---|
| Daily tend | +10 |
| Bonus challenge | +5 |
| Monthly photo | +15 |
| Unfurl Moment | +25 |
| Wilting → Settled | +40 |
| Wilting → Glowing | +75 |
| Streak milestone (7/30/100) | +50/100/250 |
| Sunday Audit | +20 |

Level Titles:

| Range | Title | XP |
|---|---|---|
| 1. 5 | Seedling | 0. 500 |
| 6. 15 | Sprout | 501. 2,000 |
| 16. 30 | Green Thumb | 2,001. 6,000 |
| 31. 50 | Plant Whisperer | 6,001. 15,000 |
| 51. 75 | Botanical Sage | 15,001. 35,000 |
| 76. 100 | Forest Guardian | 35,001. 100,000 |

Stats Dashboard: 2-column card grid. Number in display font, label in Space Mono 8px. Stats: Current Streak, Longest Streak, Total Tends, Plants Saved, Unfurl Moments, Collection Size.

Achievement Grid: 3-column, 100px tall cards. 17 total achievements across Common / Uncommon / Rare / Legendary.

Share Card: Auto-generated profile card optimized for Instagram stories.

---

## 3.8 Mindful Sessions. "Deep Tend"

Optional guided sessions. Headspace within Unfurl.

| Session | Duration | Trigger |
|---|---|---|
| Morning Check-In | 2 min | Weekday mornings, home card |
| Sunday Audit | 5 min | Every Sunday |
| Seasonal Shift | 8 min | First week of new season |
| New Plant Welcome | 3 min | After adding a plant |
| Rescue Mission | 4 min | When a plant enters Wilting |

Full-screen, Tar bg, calm slow animations. Step through one plant at a time. No timers or pressure. Completion earns XP + counts toward streak.

---

## 4. Seasonal & Temporal System

### Time-of-Day Greetings

| Time | Greeting |
|---|---|
| 5am. 8am | "Early morning, [Name]" |
| 8am. 12pm | "Good morning, [Name]" |
| 12pm. 5pm | "Good afternoon, [Name]" |
| 5pm. 9pm | "Good evening, [Name]" |
| 9pm. 5am | "Late night, [Name]" |

### Seasonal Events

| Season | Event | Feature |
|---|---|---|
| Spring (Mar 20) | Growth Season | Bonus XP, propagation guides, "Spring Awakening" badge |
| Summer (Jun 21) | Peak Growth | Weekly photo challenge, "Sun Lover" badge |
| Autumn (Sep 22) | Harvest & Rest | Collection review, dormancy tips, "Autumn Curator" badge |
| Winter (Dec 21) | Dormancy | Relaxed streak (3-day grace), "Winter Keeper" badge |

### Streak System

Types: Daily Tend, Perfect Week, Species Specialist (30 days one plant), Early Bird (7 days before 9am)  
Protection: 1 freeze per week, weekend grace (Sat/Sun skip doesn't break), travel/illness pause mode  
Milestones: 7d Seedling, 30d Green Routine, 100d Centurion, 365d Year of Growth

---

## 5. Data Model Updates

### Enhanced Plant Species

```ts
interface PlantSpecies {
  id: string;
  commonName: string;
  latinName: string;
  personality: PersonalityType;
  categories: string[];
  care: {
    waterFrequencyDays: number;
    light: LightLevel;
    humidity: HumidityLevel;
    soilMix: string;
    temperature: { min: number; max: number; unit: 'C' };
    toxicToPets: boolean;
    hardinessModifier: number;   // 0.5 (fragile) to 2.0 (resilient)
    seasonalDormancy: boolean;
  };
  quotes: Record<Mood, string>;
  knowledgeTiers: {
    seedling: string;
    voice: string[];
    origins: { nativeRegion: string; altitude: string; climate: string; wildBehavior: string };
    deepKnowledge: { airPurification: string; growthRate: string; propagation: string; culturalSignificance: string };
  };
  knowledgeDrops: string[];
  bonusChallenges: string[];
}
```

### Enhanced User Plant

```ts
interface UserPlant {
  id: string;
  speciesId: string;
  nickname: string;
  addedDate: string;
  mood: Mood;
  moodHistory: { date: string; mood: Mood }[];
  lastTended: string;
  tendCount: number;
  consecutiveTendDays: number;
  knowledgeTierUnlocked: 'seedling' | 'voice' | 'origins' | 'deep' | 'master';
  badges: string[];
  photos: { date: string; url: string; note?: string }[];
  unfurlMoments: { date: string; type: string; title: string; description: string }[];
  tendHistory: { date: string; actions: string[]; bonusCompleted?: string }[];
  notes: string;
}
```

### User Profile

```ts
interface UserProfile {
  name: string;
  level: number;
  xp: number;
  currentStreak: number;
  longestStreak: number;
  streakFreezeAvailable: boolean;
  achievements: string[];
  totalTends: number;
  plantsRescued: number;
  unfurlMomentsTotal: number;
  greenhouseShareLink?: string;
  connections: string[];  // max 20
  settings: { notificationTime: string; darkMode: boolean; travelMode: boolean };
}
```

---

## 6. Figma Make Prompts (Modular)

Paste one at a time. Let each complete before starting the next.

### Prompt 1: Design System & Theme

Update the design system across the entire Unfurl app. Do not change structure. Only visual styling.

**TYPOGRAPHY:**
- Do not change fonts or font imports. Keep the existing typography system and hierarchy.

**COLORS:**
- Keep the existing base palette. Do not introduce a new palette.
- Mood can shift the UI slightly using shade, tint, saturation, and brightness adjustments. No full theme swaps.
- Do not hardcode new global brand colors unless they already exist in the current system.

**COMPONENTS:** Cards 16px radius, pills 50px radius, mood pills = 6px dot + Space Mono 8px.  
Bottom nav: Space Mono 7px uppercase, active Grape Soda, inactive Tar 25%.  
Safe areas: 54px top, 34px bottom. 390×844 viewport. NO hamburger menus, NO FABs.

### Prompt 2: Home Screen Enhancement

Enhance HomeScreen. Keep all existing functionality.

1. STREAK: Pill badge top-right "🔥 N" Space Mono 10px, Tar bg, Oat Milk text. Tap → bottom sheet with streak details.  
2. GREETING: Time-based . "Good morning/afternoon/evening". Fraunces italic, Tar 40%.  
3. SEASON BAR: 32px full-width, Tar 4% bg. Space Mono 8px center, Tar 30%. "SPRING • Growth season . watch for new leaves"  
4. HERO CARD: Dynamic . if Wilting plant: Flamingo bg + plant quote + "Tend Now →". If Parched: Teal. If Glowing: Grape Soda. Default: daily fact on Tar 6%.  
5. QUICK TEND ROW: Horizontal scroll, 44px circles with PlantIcon. Needs-tending = full opacity + mood color ring. Already tended = 40% + lime checkmark.  
6. MOOD BARS: 3px tall bar at bottom of each plant card. 7 segments colored by daily mood. Today = rightmost.

### Prompt 3: Plant Detail Overhaul

Rebuild PlantDetailScreen with subtle mood overlays within the base palette.

MOOD ZONE (top 45%): Base surface with a subtle mood-tinted overlay (about 6% to 12% opacity). White text where needed, but keep contrast accessible. Mood pill is primary mood indicator. Avoid full-bleed solid mood fills.

SCROLL: Mood zone collapses to 56px nav bar with plant name centered and a subtle tinted strip or soft background tint.

CONTENT (Oat Milk bg): Action pills ("Tend Now" primary + secondary), Care Rhythm ring (120px, 6px stroke, countdown center), Unfurl Collection badges (2-col grid, earned + locked), Growth Log thumbnails, Notes textarea.

### Prompt 4: Daily Tend Ritual

Redesign DailyTendFlow as phased ritual.

PHASE 1 ARRIVE: 3s breathing circle (80px→120px→80px), "Take a moment with [Plant]" accent italic white 60%. Skip option.  
PHASE 2 TEND: One task at a time. Icon + name + description + "Done" pill. Card animates left on complete, next slides from right.  
PHASE 3 KNOWLEDGE DROP: Tar bg, Grape Soda 8% card. "🌿 READING THE LEAVES" label. Plant fact in accent italic. "Continue →" Acid Lime pill.  
PHASE 4 CELEBRATE: "All tended! 🌿" display font Acid Lime. Streak count. Mood change if applicable.  
PHASE 5 BONUS (30%): Honey 10% bg, dashed border. Challenge + "Maybe later" skip.

### Prompt 5: Greenhouse & Social

Add Greenhouse gallery (bottom tab) and Plant Pals feed.

GREENHOUSE: Masonry 2-col grid. Cards: 4px left border (mood color), white bg, plant name + mood pill + quote. Share button → bottom sheet with link. Guestbook section with mock visitor notes.

PLANT PALS: Card on Home "🌿 2 friends had moments" → feed screen. Mock cards: avatar + name + activity + timestamp. "🌱 Nice!" reaction + "Visit →" link. 5 mock items.

### Prompt 6: Profile & Celebrations

Enhance MeScreen + add Unfurl Moments overlay.

ME: "Green Thumb" display font 28px Grape Soda. Level 18. XP bar. 2-col stats grid (streak, tends, saved, moments). 3-col achievement badges (earned full color, locked grey). Share card button.

UNFURL OVERLAY: Full-screen Grape Soda bg. Scale-in animation. 25 floating particles (white/lime/honey). Milestone title (display 36px white), description, quote. "Save" (Acid Lime) + "Share" (white border) CTAs.

---

## 7. Implementation Sequence

Sprint 1. Visual Foundation:  
Prompt 1 → 3 → 2  
The app looks like Unfurl. Color-blocking is live.

Sprint 2. Core Loop:  
Prompt 4  
Daily tending is a ritual, not a checklist.

Sprint 3. Identity:  
Prompt 6  
Users have levels, badges, celebrations.

Sprint 4. Social:  
Prompt 5  
Greenhouse visiting and gentle friend feed.

---

## Appendix A: Plant Personality Voice Library

**Monstera (Dramatic Diva)**
- Glowing: "A new leaf? Oh, you're welcome for the content."  
- Settled: "Just thriving. No big deal."  
- Parched: "My soil is a desert and I'm writing my farewell letter."  
- Wilting: "This is your fault and we both know it."  
- Dormant: "Shh. I'm sleeping. Come back in spring."

**Snake Plant (Unbothered Minimalist)**
- Glowing: "Three new shoots. I barely tried."  
- Settled: "Purifying your air. You're welcome."  
- Parched: "I'm fine. I'm always fine."  
- Wilting: "Even I have limits."  
- Dormant: "Conserving energy. It's called strategy."

**Fern (Needy Artist)**
- Glowing: "Feeling lush. Is it the humidity? It's the humidity."  
- Settled: "This misting schedule is acceptable."  
- Parched: "I need humidity, not vibes."  
- Wilting: "I'm dissolving. This is the end."  
- Dormant: "I'm between creative periods."

**Pothos (Chill Surfer)**
- Glowing: "Dude. Look at these trails. Epic."  
- Settled: "Oh, you remembered me. Cool."  
- Parched: "Could use a drink, no rush though."  
- Wilting: "Bro. Even I can't handle this."  
- Dormant: "Taking a gap season. Be back."

**Fiddle Leaf Fig (High-Maintenance Influencer)**
- Glowing: "Camera-ready. Always."  
- Settled: "The lighting in here is finally acceptable."  
- Parched: "Was that a draft? I felt a draft."  
- Wilting: "I told you that window was wrong."  
- Dormant: "Rejuvenating. Don't touch me."

**Cactus (Desert Philosopher)**
- Glowing: "Patience pays. Look at this bloom."  
- Settled: "I've been fine for three weeks. Relax."  
- Parched: "I'm FROM the desert. This is fine."  
- Wilting: "You overwatered me, didn't you."  
- Dormant: "Meditation mode. Check back in April."

**Calathea (Prayer Plant / Spiritual Guru)**
- Glowing: "The energy in here is immaculate."  
- Settled: "My leaves are moving with the light. Alignment."  
- Parched: "My spiritual practice requires consistent moisture."  
- Wilting: "The vibes are off. Way off."  
- Dormant: "In deep contemplation. Water only."

**ZZ Plant (Corporate Survivor)**
- Glowing: "Exceeding expectations, as always."  
- Settled: "Another quarter of consistent growth."  
- Parched: "I flagged this in my last performance review."  
- Wilting: "This is a hostile work environment."  
- Dormant: "On PTO. Do not disturb."

**Philodendron (The Cool Older Sibling)**
- Glowing: "Growing fast. Try to keep up."  
- Settled: "Low maintenance. That's the brand."  
- Parched: "I'm not dramatic about it, but. water?"  
- Wilting: "I don't ask for much. And yet."  
- Dormant: "Recharging. Back when I feel like it."

**Rubber Plant (The Quiet Achiever)**
- Glowing: "Look at this new leaf. Absolute unit."  
- Settled: "Steady growth. Every single day."  
- Parched: "I'm not complaining. I'm just saying."  
- Wilting: "Even the reliable ones need help sometimes."  
- Dormant: "Storing energy for something big."

**Peace Lily (The Empath)**
- Glowing: "I bloom when the energy is right. And it's right."  
- Settled: "Feeling the harmony in this room."  
- Parched: "I'm drooping because I care too much."  
- Wilting: "I absorb the stress in this house."  
- Dormant: "Resetting my emotional baseline."

**Alocasia (The Dramatic Model)**
- Glowing: "These leaves deserve their own gallery."  
- Settled: "Maintaining bone structure. Naturally."  
- Parched: "One leaf fell and I've never been the same."  
- Wilting: "Everything about this is wrong."  
- Dormant: "I'm underground now. It's a phase."

---

## Appendix B: Knowledge Drop Library (Sample)

**Species Lore:**
- "Monstera leaves develop holes. called fenestrations. to let wind pass through without snapping the leaf. Adaptation is beautiful."  
- "Pothos can survive in almost no light because in the wild, it starts on the dark forest floor and climbs trees toward the sun."  
- "Snake plants perform CAM photosynthesis. they open their pores at night instead of during the day. Night workers."

**Care Science:**
- "Bright indirect light means about 10,000. 20,000 lux. Your reading nook is probably perfect."  
- "Bottom-watering ensures the entire root ball gets evenly moist. Top-watering can create dry pockets."  
- "Yellow leaves near the bottom = overwatering. Yellow at the top = underwatering. Location matters."

**Observation Prompts:**
- "Look at the undersides of the leaves. See any tiny webs or dots? That's how you catch spider mites early."  
- "Touch the soil 2 inches down. Still moist? Wait another day."  
- "Notice which direction your plant leans. It's reaching for the light. Rotate 90° to even it out."

**Seasonal:**
- "Spring equinox: your tropicals feel the longer days. New growth starts now. Begin monthly fertilizing."  
- "Midsummer: evaporation increases. Water 20% more often than usual."  
- "Deep winter: most houseplants want less water, more humidity. A pebble tray helps."

**Cultural:**
- "In Victorian England, owning a Monstera was a status symbol. Only the wealthy had greenhouse space for tropicals."  
- "The ZZ plant was only introduced to Western horticulture in 1996. Before that, it grew wild in eastern Africa for millions of years."  
- "Peace lilies are given as sympathy plants because they bloom in low light. thriving even in dark times."

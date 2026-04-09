Build the Plants collection screen at /plants.

### Layout:

1. **Header** — "Plants" in display font (28px, hero color) + circular add button (hero bg, white plus icon, 40px diameter — 44px touch target with padding). Flex between, vertically centered.

2. **Search bar** — rounded-xl, white bg, 1px border at dark/10%, search icon + text input. Body font, 14px. Min-height 44px. Full width of content area.

3. **Filter pills** — horizontal scrollable row of mood filters: All, Glowing, Settled, Parched, Dormant. Use overflow-x-auto with -webkit-overflow-scrolling: touch, scroll-snap-type: x mandatory, hide scrollbar (scrollbar-width: none, ::-webkit-scrollbar display none). Each pill: min-height 36px, min-width for touch. Active: hero bg + white text. Inactive: dark/5% bg, 50% opacity. Mono font, 11px. Add scroll padding so first/last pills don't clip against screen edges.

4. **View toggle + count** — left: "{N} PLANTS" in mono. Right: GRID / LIST toggle buttons (44px touch target each).

5. **Plant grid/list** — Grid view: 2-column grid with gap-3. On 375px this gives ~162px per card — images should be aspect-ratio 4/5 or similar so they're not too tall. Plant name in display font, species in body font italic (use truncate if needed), last watered + location in mono. List view: single column of PlantCard "compact" variant, full width.

6. **Empty state** — when filters return nothing: centered body text, 40% opacity.

Include search filtering by name/nickname, mood filtering, and smooth view transitions. All scrollable content has momentum scrolling.
PROMPT 3 — Plant Detail Screen
Build the Plant Detail screen at /plants/:plantId. This is the Tamagotchi screen — the core relationship view.

### Layout:

1. **Hero image** — full-width (edge to edge within the max-w-[440px] container), h-72 (288px) on standard iPhones. On iPhone SE (667px tall), this might need to be h-56 (224px) to leave room for content — use min(288px, 40vh) or similar. object-cover. Gradient overlay fading to surface color at bottom. Back button (left, top safe area + 8px, rounded circle, white/90% bg, blur backdrop, 40px, 44px touch target) and camera button (right, same style).

2. **Name + Mood** — pulled up with -mt-8 and relative z-10 so it overlaps the hero gradient. Display font 28px hero color for nickname. MoodPill next to it. Species in italic body font below. Location with MapPin icon in mono. Content area resumes px-5 padding.

3. **Plant Voice** — rounded card with hero/5% tint bg + 1px border. Italic body font quote from the plant's current mood voice line. Personality description in mono below at 30% opacity. This is the Tamagotchi moment — the plant speaks to you. Card must not overflow on 375px.

4. **Care Actions** — "DAILY TEND" label in mono. Flex-wrap row of rounded pill buttons for each care action (Water, Mist, Rotate, Observe, etc.) with lucide icons. Each pill: min-height 40px, comfortable horizontal padding. Default: hero/8% bg, hero text. When tapped, animate to matcha bg + dark text with checkmark. These are interactive — tapping marks the action as done. Flex-wrap ensures they flow onto multiple lines on narrow screens.

5. **Quick Stats** — 3-column grid: Last water, Next water, Unfurl count. Each in a rounded card with mono label + body font value. On 375px, values might need to be 13px instead of 14px — use a size that doesn't cause wrapping.

6. **Tend Log** — "TEND LOG" mono header with "VIEW ALL" link (44px touch target). List of recent tend entries, each as a row with: action icon in hero/8% rounded square (32px), action name (body font 600), note if present (body font 12px, 40% opacity), date (mono, 25% opacity). Each row min-height 48px.

7. **Unfurl Archive** — if plant has unfurled moments, show them here. Sparkles icon + "UNFURLED (N)" mono header. Cards with display font title in hero, body text content, trigger + date in mono.

8. **Monthly Photo CTA** — full-width rounded pill button, hero bg, white text, camera icon. "Take monthly photo". Min-height 48px. Sits above the scroll bottom padding.

All sections should stagger in with motion/react (opacity + y, 0.3s, progressive delays). The page scrolls vertically with momentum.
PROMPT 4 — Daily Tend Flow
Build the Daily Tend flow. This should be accessible from:
- The Plant Detail screen (tapping any care action)
- The "Today's Tends" section on Home (tapping a plant card's TEND badge)

### Implementation: 
Use a drawer/sheet overlay (vaul package) that slides up from bottom. The drawer should take up ~90% of viewport height (leaving the status bar visible) and have a rounded top. This feels native on iOS — like a system sheet. The drawer must respect safe-area-inset-bottom for its internal content padding.

### Flow (3 steps, inside the drawer):

**Step 1 — Observe**
"Reading the Leaves" — an observation prompt.
- Drawer drag handle at top (centered, 40px wide, 4px tall, rounded, neutral color)
- Plant image (80px rounded-2xl, centered) + plant name in display font
- A question in body font (16px): "How do your plant's leaves look today?"
- Options as a vertical stack of rounded pills (full-width, min-height 48px each, left-aligned text):
  - Bright & firm
  - A little droopy
  - Yellowing tips
  - Dry & crispy
  - Spotting/marks
  - Looking great
- Single-select. Default: surface bg, 1px border. Selected: hero bg + white text.
- "Next" pill button at bottom, pinned above safe area. Hero bg, min-height 48px.

**Step 2 — Tend**
The action screen.
- Care actions as large tappable cards stacked vertically (not a grid — full width).
- Each card: rounded-2xl, 1px border, min-height 72px. Left: icon in 44px rounded square. Right: action name (body, 15px, 600) + short description (body, 13px, 40%).
  - Water: "Top inch dry? Time for a drink."
  - Mist: "Humidity boost for tropical plants."
  - Rotate: "Quarter turn for even growth."
  - Observe: "Just checking in. That counts."
  - Trim: "Remove dead or yellowing leaves."
  - Dust: "Clean leaves = happy stomata."
- Tapping toggles done state (checkmark, matcha bg). Can select multiple.
- "Done" pill button pinned at bottom.

**Step 3 — React**
The plant responds. This step takes over the full drawer.
- Centered layout, vertically centered in the drawer.
- Plant mood dot (animated pulse) + mood label in mono
- Large italic quote in body font (18px), the plant's voice line specific to what you just did.
- If mood shifted: animated "before → after" mood transition (old mood fades left, new mood fades in right).
- If an Unfurl triggers: special moment — "A new leaf unfurled" in display font (28px, matcha color), sparkle animation, lore text fades in below. This is the magic moment — give it space and drama.
- "Close" pill button at bottom returns to Plant Detail.

### Voice lines to include per action:
- Monstera watered: "Finally. I was beginning to draft my farewell letter to the other plants."
- Monstera observed: "I see you noticing my new aerial root. Yes, I grew that on purpose."
- Pothos watered: "Oh hey. Yeah, I needed that. No big deal though."
- Fern misted: "The humidity... it's... *chef's kiss*. Keep going."
- Snake Plant observed: "Another day of quiet excellence. You could learn a lot from me."
- Cactus observed: "Time moves differently for those of us who measure life in decades."

Use motion/react for all transitions between steps (AnimatePresence with slide/fade). The whole flow should feel like a ritual, not a form.
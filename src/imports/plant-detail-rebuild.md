Rebuild the PlantDetailScreen to make each plant feel like its own world. The mood should influence the atmosphere through subtle overlays and tinting — not full-bleed color takeovers.

MOOD ZONE (top ~40% of the screen, roughly 340px):

Background approach: Start with the base Oat Milk surface. Layer a mood-tinted overlay at 8-12% opacity on top. This creates a subtle atmosphere shift per mood without jarring color swaps. The mood pill remains the primary color anchor.

Content in the mood zone — use appropriate contrast for readability on the tinted surface:
- Back arrow (top-left) and overflow menu dots (top-right): Tar color, 44px tap targets
- Plant common name: display font, 28px, Tar
- Latin name: DM Sans 12px, Tar at 40% opacity
- Personality quote: accent italic font, 15px, Tar at 50% — pull from the plant's personality quotes based on current mood. Examples: "A new leaf? Oh, you're welcome for the content." (Monstera Glowing), "I need humidity, not vibes." (Fern Parched), "Purifying your air. You're welcome." (Snake Plant Settled). Max 2 lines, ellipsis if longer.
- Mood pill: centered horizontally. Show colored dot + mood name + duration ("Glowing • 12 days"). Use the mood color at 8% as the pill background.
- "Last tended: yesterday" in Space Mono 8px, Tar at 30%

Mood-specific atmospheric touches (very subtle, never distracting):
- Glowing (Grape Soda): Add a faint radial highlight behind the mood pill — same purple family, about 6% opacity. Implies luminosity.
- Settled (Acid Lime): No extra effects. Clean confidence.
- Parched (Deep Teal): Two very faint, thin wavy horizontal lines near the bottom of the mood zone at 3% opacity. Suggests water.
- Wilting (Flamingo): The mood pill has a very slow pulse — scale 1.0 to 1.02 over 2 seconds, looping. Like a heartbeat. Gentle urgency.
- Dormant (Honey): More whitespace in the zone. Everything slightly lower contrast. Quiet, resting energy.

SCROLL BEHAVIOR:
As user scrolls up, the mood zone collapses into a 56px navigation bar at the top. Plant name centers in the nav bar (DM Sans 600 16px, Tar). The mood tint compresses into a subtle tinted strip in the nav area. Mimics iOS large-title collapse.

CONTENT ZONE (below mood zone, Oat Milk background, scrollable):

Section A — Action Buttons:
- "Tend Now" primary pill button: Tar bg, Oat Milk text, DM Sans 600 14px
- Secondary action pills: "Water", "Mist", "Rotate", "Photo" — 1px Tar border, Tar text, smaller size
- Horizontal row, 8px gap between pills, 20px horizontal padding

Section B — Care Rhythm Ring:
A circular visualization showing the watering cycle. 120px diameter, 6px stroke width in Deep Teal. The stroke fills clockwise to show progress through the cycle (like a countdown timer ring). Center text: "WATER" in Space Mono 8px, and "in 2 days" in DM Sans 600 16px below it. Tapping opens a bottom sheet with the full care schedule.

Section C — Plant Knowledge (Progressive Unlock):
Show a vertical stack of knowledge tier cards:
- 🌱 Seedling (Day 1): Basic care info — light, water, soil, toxicity. Always visible. Show as a simple info card.
- 🗣️ Voice (Day 7): "Personality unlocked" — indicates quotes now appear in the mood zone. Show as earned with a checkmark.
- 🔒 Origins (Day 30): If locked, show as a teaser card: "Keep tending for 23 more days to unlock" with a slim progress bar. If unlocked, show native habitat, climate, and wild behavior info.
- Further tiers (Day 90 Deep Knowledge, Day 180 Mastery) are hidden until the one before them is unlocked.

Section D — Unfurl Collection:
2-column grid of badge cards, 8px gap. Each badge is a 76px square:
- Earned badges: mood-color-family background (lighter tint), white icon, Space Mono 8px name
- Locked badges: Tar at 4% background, "?" icon at 15% opacity, name at 20% opacity
- Show badges: "First Tend", "One Week", "First Photo", "Monthly Regular", "Crisis Averted", "Glowing Achievement"
- Show 3-4 earned and 2-3 locked as appropriate for mock data

Section E — Growth Log:
Horizontal scroll of 64px square photo thumbnails with 12px border-radius. Most recent first. If no photos exist, show a placeholder card: "📸 Take your first photo" with camera icon and accent italic text: "One photo a month. Watch the change."

Section F — Notes:
Simple textarea for personal notes. Tar bg at 3%, 12px border-radius, DM Sans 14px placeholder: "Where I bought it, why I love it..."
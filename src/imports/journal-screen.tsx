Build the Journal screen at /journal. Two sections: Unfurl Moments and Recent Activity.

All content within px-5 side padding. Top padding clears safe area (pt-14).

### Unfurl Moments section:
- Sparkles icon + "UNFURL MOMENTS" mono header
- Cards stack vertically with gap-3. First/latest card uses hero bg (plum) with matcha title — the "featured" moment. Remaining cards use surface bg with hero title.
- Each card: rounded-3xl, p-5 padding. Shows: plant name pill (mono, 9px), date, title in display font (20px), full lore content in body font (14px, generous line-height 1.65), trigger description in mono (10px).
- Cards should feel like editorial content — generous padding, breathing room. On 375px, text wraps naturally — no truncation on these cards.

### Recent Activity section:
- BookOpen icon + "RECENT ACTIVITY" mono header
- Aggregated tend log from all plants, most recent first.
- Each row: rounded-xl, 1px border, px-3.5 py-3, min-height 48px. Action name (body font 600), plant name (mono, hero color, 50% opacity), note if present, date in mono.
- Subtle borders between rows.

### Scroll behavior:
Momentum scrolling, all content ends above bottom nav safe area. The Unfurl Moments section is the hero content — it gets visual priority.
PROMPT 6 — Profile & Settings
Build the Profile / Me screen at /me.

All content within px-5 side padding. Top padding clears safe area (pt-14).

### Layout:

1. **Header** — "You" in display font (28px, hero color).

2. **Stats grid** — 3-column grid with gap-3:
   - Total plants (Leaf icon)
   - Total tends (Calendar icon)
   - Total unfurls (Sparkles icon)
   Each: icon in hero color at 50%, number in display font (24px), label in mono (10px). Cards: rounded-2xl, p-4, 1px border, surface bg. On 375px these are ~105px each — number and label must fit without wrapping.

3. **Settings list** — rounded-2xl card with 1px border, surface bg. List items:
   - Notifications — "Reminders & alerts" (Bell icon)
   - Appearance — "Light, dark, or auto" (Moon icon)
   - Photo reminders — "Monthly photo schedule" (Camera icon)
   - Help & feedback — "Get in touch" (HelpCircle icon)
   Each row: min-height 56px, px-4. Icon in hero/8% 36px rounded-xl square. Title in body font 600 (15px). Subtitle in body font 12px at 40%. Chevron-right at 15% opacity. 1px border between rows using dark at 6%.

4. **App branding** — centered, mt-10: "unfurl" in display font at 30% hero, tagline in mono at 20% dark.

All settings rows are tappable with active:bg-muted feedback. They don't navigate anywhere yet. All touch targets meet 44px minimum.
PROMPT 7 — Monthly Photo Screen (bonus)
Build a Monthly Photo screen, accessible from the Plant Detail camera button and the "Take monthly photo" CTA. Route: /plants/:plantId/photo or a drawer overlay.

### Layout (within px-5, pt-14 safe area):

1. **Camera view placeholder** — large rounded-3xl area, aspect-ratio 3/4 (fits ~300px tall on standard iPhones, shorter on SE — use max-h-[40vh] as a cap). Hero/5% bg with centered camera icon (48px, hero color at 30%) and "Take a photo of [plant name]" in body font (15px, dark at 50%). Full width.

2. **Photo guidelines** — mt-6. 3 tips stacked vertically with gap-2:
   - "Same spot, same angle each month"
   - "Natural light, no flash"
   - "Include the whole plant and pot"
   Each: flex row with numbered circle (24px, hero/8% bg, mono 11px) + text in body font 14px. Min-height 44px per row.

3. **Previous photos timeline** — mt-8. "PREVIOUS PHOTOS" mono header. Horizontal scroll with -webkit-overflow-scrolling: touch, scroll-snap, hide scrollbar. Mock 2-3 photos as rounded-2xl cards (120px wide, aspect-ratio 3/4), with date overlay in mono at bottom. If no photos yet, show empty state: "No photos yet — your first one starts the Growth Log."

4. **What happens next** — mt-6. Explainer card: rounded-2xl, hero/5% bg, p-4.
   "Your plant will read this photo and respond with what it sees — new growth, dry soil, yellowing leaves. The more photos over time, the more it learns about your specific plant."
   Body font, 14px, 55% opacity, line-height 1.65.

5. **Action buttons** — mt-6, sticky bottom area above safe inset.
   - Primary: "Take photo" pill button, hero bg, white text, camera icon, min-height 48px, full width.
   - Secondary: "I'll do this later" text link centered below, mono 12px, dark at 30%, 44px touch target.
DESIGN REFERENCE — Paste alongside any prompt if the AI loses context
### iOS Viewport Rules (apply to every screen)

- App shell: max-w-[440px] mx-auto — never stretches beyond iPhone 16 Pro Max width. Centered phone-width column on desktop preview.
- Safe area top: pt-14 (56px) minimum. Clears Dynamic Island (59px) and SE status bar (20px).
- Safe area bottom: Bottom nav includes pb-[env(safe-area-inset-bottom,34px)]. Main content uses pb-28.
- Viewport height: min-h-[100dvh] not min-h-screen. dvh accounts for Safari's dynamic toolbar.
- Scroll: overscroll-behavior-y: contain. -webkit-overflow-scrolling: touch.
- Touch targets: Every tappable element at least 44×44px. Expand with padding if visual element is smaller.
- No hover states: Touch-only. Use active: states (scale, bg change).
- Smallest viewport test: Everything must work at 375×667px (iPhone SE).

### Component Patterns

**Section headers:** Display font 20px. Count badge in mono pill. "VIEW ALL" in mono, hero color at 60%, 44px touch target.

**Cards:** 24px radius (rounded-3xl), 1px border-border, subtle shadow. active:scale-[0.98]. No hover.

**Color-mix backgrounds:** color-mix(in srgb, var(--unfurl-secondary) 15%, transparent) instead of hex with opacity.

**Spacing:** Generous. mt-8 between sections. p-4 to p-5 inner padding. px-5 (20px) side padding on all screens.

**Animations:** motion/react. Entrance: opacity 0→1, y 12→0, 0.3-0.4s. Stagger: 0.05s increments. Interactive: active:scale-[0.98].

**Icons:** lucide-react, 14-18px inline, 20px nav. strokeWidth 1.5.

**Text hierarchy:**
- Screen title: display, 28-32px, hero
- Section title: display, 20px, dark
- Card title: body, 15px, 600 weight, dark
- Body: body, 14px, dark
- Subtitle: body, 13px, dark at 45-55%
- Label/status: mono, 10-11px, uppercase, 0.5-1.5px tracking
- Timestamp: mono, 10px, dark at 20-25%

**Bottom nav:** Fixed at bottom of app container (not viewport). env(safe-area-inset-bottom). 4 items: icon (20px) + label (mono, 10px). Active: hero, full opacity. Inactive: dark at 30%. Touch target: full column width × 56px min height.

**Horizontal scroll:** overflow-x: auto. scrollbar-width: none. scroll-snap-type: x mandatory. scroll-margin-left: 20px on first child.
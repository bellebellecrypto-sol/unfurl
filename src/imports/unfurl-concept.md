## APP NAME

**Unfurl**
Tagline: *Tend daily. Watch it unfurl.*

Previously explored: tend, sola, mossa, nurra, ovra, forra. All rejected. Unfurl won.

---

## THE CORE CONCEPT

A plant care app built around **living relationships**, not courses, schedules, or finish lines. The model is a **Tamagotchi** — your plant lives, reacts, has moods, and reveals itself slowly over time. The longer you tend, the more it shows you. No endpoint. Just deepening.

**Not:**
- A timer app with better design
- A linear course (plant care isn't linear — it's cyclical, seasonal, relational)
- A streak system that guilts you
- Generic tips that don't know your plant

**Yes:**
- A Tamagotchi — each plant has a live mood, a distinct personality and voice
- A cyclical relationship: Tend → React → Photograph → Unfurl → Tend again
- A daily tend ritual that becomes intrinsically rewarding
- An app that knows your specific plant from monthly photos
- Something that reveals more of itself the longer you show up

---

## THE TEND CYCLE

The core loop — cyclical, not linear:

1. **Tend** — Daily check-in. Water, observe, note what you see.
2. **React** — Plant responds in its own voice. Mood shifts.
3. **Photograph** — Monthly photo. App reads your specific plant via vision AI.
4. **Unfurl** — Something new reveals itself. Lore, behaviour, a secret. Unpredictable.
5. **Tend again** — The cycle continues. Deeper each time.

---

## TERMINOLOGY — LOCKED

| Concept | Language |
|---|---|
| App name | **Unfurl** |
| Tagline | *Tend daily. Watch it unfurl.* |
| Daily check-in | **Daily Tend** |
| Lore / knowledge reveal | **Unfurl** / *A new leaf unfurled* |
| Full lore unlocked | *Fully unfurled* |
| Plant moods | **Glowing / Settled / Parched / Wilting / Dormant** |
| Care history | **Tend Log** |
| Plant biography / photo timeline | **Growth Log** |
| Observation check | **Reading the Leaves** |
| Guides section | **The Greenhouse** |
| Monthly photo feature | **Monthly Photo** |

**Note:** No XP, no points, no linear progression stages, no graduation mechanic. The relationship deepens but has no finish line.

---

## FEATURES — FINAL SET

### Core (elevated)
- **Plant Library & Collection** — species database, care data, personal collection
- **Adaptive Care Reminders** — adjusts for season, conditions, your tend consistency. Reminders become optional naturally as habit forms — not as a "graduation" but because you simply don't need them
- **Soil & Care Guides (The Greenhouse)** — editorial, not clinical. Soil mixes, propagation, seasonal care

### Innovative
- **Tamagotchi Plant Moods** — live emotional state per plant (Glowing / Settled / Parched / Wilting / Dormant). Shifts based on care and what the app saw in the last photo. Not a health bar — a mood.
- **Plant Personality & Voice** — every species has a distinct voice that deepens over time. New lines unlock as relationship develops. Can't be forced.
- **Reading the Leaves** — daily observation prompts train you to read plant signals yourself. Questions evolve over months as your ability improves.

### Novel
- **Monthly Plant Photos** — once a month, photograph your plant. Vision AI reads actual state (yellowing, leggy growth, dry soil, new growth) and plant responds specifically to what it sees. Not generic advice.
- **Visual Growth Log** — every photo, milestone, and tend stacked into a living timeline per plant. Emotional. People keep the app for this.
- **Unfurl Moments** — unpredictable lore and knowledge reveals triggered by tending, photos, streaks, seasonal shifts. Not quizzes. Discoveries. Can't be scheduled or forced.

---

## PLANT VOICES — FOUR ESTABLISHED

| Plant | Personality | Voice |
|---|---|---|
| Monstera | Dramatic, theatrical, self-important | "Finally. I was beginning to draft my farewell letter to the other plants." |
| Pothos | Unbothered, dry humour, chill | "Oh, you remembered me. Cool. I wasn't worried. I was just... vibing." |
| Cactus | Stoic, philosophical, enduring | "I have survived drought. I have survived neglect. I have survived overwatering in 2019." |
| Snake Plant | Wellness influencer, aspirational, smug | "Purifying your air while you sleep. Living my purpose. Drink water. Touch grass." |

Voice deepens over time — new lines unlock as relationship matures. Early lines are introductory. Later lines are the best ones.

---

## UNFURL MOMENTS — HOW THEY WORK

- Triggered unpredictably by: consistent tending, monthly photos, seasonal shifts, observation streaks
- Always lore or biology — the *why* behind plant behaviour
- Delivered as a distinct in-app moment: *"A new leaf unfurled"*
- Accumulate in an Unfurl archive per plant
- Cannot be forced or scheduled — you just have to show up

**Example triggers & content:**
- 14 consecutive tends → fenestration biology (why Monstera has holes)
- Photo shows aerial root → climbing behaviour + moss pole suggestion
- First autumn → seasonal rest explanation
- Photo shows dust on leaves → stomata biology + cleaning tip
- 5 correct observations in a row → how to read where new growth is heading

---

## SCREEN ARCHITECTURE — 10 SCREENS

| # | Screen | Tag |
|---|---|---|
| 01 | Home / Today | Core |
| 02 | Plant Detail | Innovative |
| 03 | Daily Tend | Innovative |
| 04 | Monthly Photo | Novel |
| 05 | Growth Log | Novel |
| 06 | Unfurl Moments | Novel |
| 07 | Plant Library | Core |
| 08 | The Greenhouse | Core |
| 09 | Onboarding | Core |
| 10 | Settings | Core |

---

## BRAND IDENTITY — STATUS

### Name ✓ LOCKED
**Unfurl**

### Typography ✓ LOCKED

Three font stacks, each with a specific role:

| Role | Font | Stack | Source | Weights |
|---|---|---|---|---|
| Display | Coxx VF | `"coxx vf-trial", "Bricolage Grotesque", sans-serif` | Trial VF / Google Fonts fallback | Variable, default 500 |
| Body | Apercu Pro | `"Apercu Pro", system-ui, sans-serif` | Colophon Foundry (licensed) | 400, 600 |
| Mono | IBM Plex Mono | `"IBM Plex Mono", monospace` | Google Fonts | 300, 400, 500, 600, italic 400 |

**Google Font imports** (add to `/src/styles/fonts.css`):
```css
@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,200..800&display=swap');
@import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:ital,wght@0,300;0,400;0,500;0,600;1,400&display=swap');
CSS custom properties (in :root of theme.css):

--unfurl-font-display: "coxx vf-trial", "Bricolage Grotesque", sans-serif;
--unfurl-font-body:    "Apercu Pro", system-ui, sans-serif;
--unfurl-font-mono:    "IBM Plex Mono", monospace;
Coxx VF is the target display font — grotesque with optical quirks, variable width.

Bri colage Grotesque from Google Fonts is the free approximation (ink traps, vintage-meets-modern).

Apercu Pro requires a Colophon Foundry license; system-ui is the fallback.
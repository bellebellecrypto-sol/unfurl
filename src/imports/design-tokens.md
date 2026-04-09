Type Scale
Level	Font	Size	Usage
Display	Display stack	48px	Hero headlines, splash
Heading	Display stack	32px	Screen titles, section heads
Subhead	Display stack	24px	Card titles, inline heads
Body	Body stack	16px	Paragraphs, descriptions
Body small	Body stack	14px	Secondary copy, captions
Label	Mono stack	12px	Status pills, metadata · uppercase · 1–2px tracking
Caption	Mono stack	11px	Timestamps, tertiary info · uppercase · 1.5px tracking
Color ✓ LOCKED — Plum & Matcha
5 semantic palette roles + 2 utility colours:

Role	Name	Hex	CSS token	Tailwind slot
Hero	Plum	#4F0C28	--unfurl-hero	bg-primary / text-primary
Secondary	Matcha	#BAD797	--unfurl-secondary	bg-secondary / text-secondary
Accent 1	Chocolate	#5C3A2E	--unfurl-accent-1	bg-accent / text-accent
Accent 2	Sage Periwinkle	#A3B4D4	--unfurl-accent-2	text-muted-foreground / ring-ring
Neutral	Warm Neutral	#DED8D0	--unfurl-neutral	bg-muted / border-border
Utility	Hex	CSS token	Tailwind slot
Surface (light bg)	#F2EEE8	--unfurl-surface	bg-background / bg-card
Dark (foreground)	#2A0818	--unfurl-dark	text-foreground
Direct palette classes also available: bg-unfurl-hero, text-unfurl-accent-2, border-unfurl-neutral, etc.

Destructive: #B91C3A (light) / #E03050 (dark)

Dark Mode
Primary ↔ Secondary swap for inverse hierarchy:

Slot	Light	Dark
--background	#F2EEE8 (surface)	#2A0818 (dark)
--foreground	#2A0818 (dark)	#F2EEE8 (surface)
--primary	#4F0C28 (hero)	#BAD797 (secondary)
--primary-foreground	#FFFFFF	#2A0818 (dark)
--card	#F2EEE8 (surface)	#351030
--secondary	#BAD797 (secondary)	#3A1020
--muted / --border	#DED8D0 (neutral)	#3A1020
--accent	#5C3A2E (chocolate)	#5C3A2E (stays)
--muted-foreground / --ring	#A3B4D4 (sage-peri)	#A3B4D4 (stays)
--sidebar	#2A0818	#1C0610
Contrast Audit (all WCAG AA)
Pairing	Ratio
Hero #4F0C28 on Surface #F2EEE8	~12.5:1
Dark #2A0818 on Surface #F2EEE8	~14.8:1
Accent 1 #5C3A2E on Neutral #DED8D0	~7.1:1
Secondary #BAD797 on Dark #2A0818	~8.4:1
Accent 2 #A3B4D4 on Dark #2A0818	~6.2:1
Provenance
Palette assembled from two variations explored in the Mix & Match Studio (separate Make file):

Base: Warm Neutral variant (warmer cream #F2EEE8 + caramel #DED8D0)
Accent 2: Sage Shift variant (cooler periwinkle pushed to #A3B4D4 from original #9BA8D0)
Hero, Secondary, Accent 1 unchanged from original Plum & Matcha direction
Cherry red (#A8303A) was the original accent — swapped for Chocolate (#5C3A2E) for warmth
Surface and Dark removed as named palette roles, kept as utility derivations
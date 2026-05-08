# Wayfind — Design Brief

> A one-page reference for the visual language. Everything we build follows this.

## Concept

**The Travel Journal.** Wayfind is a warm, editorial travel companion — the digital
equivalent of a hand-bound trip planner. Cream paper, confident typography, restrained
ornament. We're rejecting both the "bright SaaS dashboard" aesthetic and the "AI sparkle"
aesthetic in favor of something that feels considered, human, and quiet.

Reference inflections: Kinfolk, Field Notes, Aesop's notebooks, the inside cover of a
Penguin Classic. Trip planning is romantic. Treat it that way.

---

## Palette

The whole app lives on **warm cream**, not white. White is for paper-card surfaces that
sit on top — the contrast is gentle but real.

| Token              | Use                                         |
| ------------------ | ------------------------------------------- |
| `--paper`          | App background. Warm off-cream, like aged paper. |
| `--surface`        | Cards, panels — slightly warmer than pure white. |
| `--surface-strong` | Inset zones (form chips, code-like blocks).      |
| `--ink`            | Headlines, primary text. Warm near-black.        |
| `--ink-soft`       | Body copy.                                       |
| `--ink-muted`      | Captions, labels, supporting metadata.           |
| `--rule`           | Hairlines, subtle dividers.                      |
| `--accent`         | Terracotta. **One element per screen.** Primary CTA, key live indicators. |
| `--accent-soft`    | Tinted accent backgrounds. Used sparingly.       |

**Status palette is intentionally muted** — we never use neon greens or fire-engine reds.
Sage, ochre, dusty rose, slate. Status colors should look at home next to a black-and-white
photograph.

**Day palette** (for the seven-color rotation) is similarly muted — forest, ochre, slate,
plum, olive, teal, burgundy. Editorial, not playful.

---

## Typography

| Role     | Family            | Why                                                |
| -------- | ----------------- | -------------------------------------------------- |
| Display  | **Fraunces**      | A serif with personality. Use the italic for accents. |
| Body     | **Inter**         | Neutral, hardworking, doesn't compete with display. |
| Mono     | **Geist Mono**    | Times, codes, numbers. Already there.              |

**Heuristics:**
- Hero copy is Fraunces. Body copy is Inter. Don't mix mid-sentence except for italic emphasis.
- Italic is permitted on city names, dates, and editorial flourishes. Use it like a magazine
  uses italic — once a paragraph, not every other word.
- Numbers in tables/timelines are mono. Prices, durations, times — mono.
- Tracking: tight on display (`-0.02em`), normal on body, slightly loose on small caps labels (`0.08em`).

---

## Spacing & rhythm

4px base. Use 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96 / 128.

Editorial layouts breathe — generous outside margins, tighter inside groups. When in doubt,
add space. Don't be afraid of empty room.

---

## Radius

| Element             | Radius |
| ------------------- | ------ |
| Cards, panels       | 16px   |
| Buttons, inputs     | 12px   |
| Pills, chips, badges | full  |
| Hero card / featured | 20px  |

Soft, but not balloon-like. Never sharp.

---

## Elevation

Three steps. That's it.

```
--shadow-1: 0 1px 0 rgba(20, 18, 14, 0.04);                      /* hairline lift */
--shadow-2: 0 1px 0 rgba(20, 18, 14, 0.04), 0 6px 16px rgba(20, 18, 14, 0.05);
--shadow-3: 0 24px 48px -16px rgba(20, 18, 14, 0.18);              /* dialogs, popovers */
```

The warm background does most of the separation work. Shadows are restraint, not flair.

---

## Motion

| Token       | Curve                                        | Duration |
| ----------- | -------------------------------------------- | -------- |
| `ease-soft` | `cubic-bezier(0.16, 1, 0.3, 1)` (decelerate) | 200–300ms for state, 500ms for entrance |
| `ease-in-soft` | `cubic-bezier(0.4, 0, 0.6, 0.4)`          | exits |

No bounces. No springs. No decorative motion. Animation should feel like a page turning, not
a notification popping.

Three permitted patterns:
1. **Reveal**: opacity 0→1 + translate 8px→0
2. **Fade**: opacity 0→1
3. **Pulse**: gentle 2s loop on live indicators only ("Now", "Today")

---

## Component principles

- **One CTA per screen.** The terracotta accent goes on that CTA and nowhere else.
- **Cards float, never stack.** Generous gaps between cards (24–32px) so each reads as its
  own object.
- **Asymmetric is fine.** Editorial layouts don't have to be perfect grids. Let things sit
  where they look right.
- **Photography substitutes.** Where reference designs use photography, we use either the
  Google map itself, large numerals, or strong typography. We don't fake imagery.
- **No emoji in UI chrome.** Icons only. Emoji are reserved for user-typed strings (e.g. preset
  disruption text).
- **Mono numerals.** Times (08:00), prices (₹14,500), durations (1h 20m) — all mono.

---

## What we deliberately reject

- Glassmorphism, frosted blur panels.
- Bright multi-color gradient backgrounds.
- ✨ "AI sparkle" treatment (no Sparkles icon as primary brand element).
- Avatar clusters / fake social proof ("23 incoming requests").
- Voice-input affordances that don't actually work.
- Default Tailwind blue/indigo as primary brand color.
- More than one accent color competing for attention.
- Decorative motion that doesn't communicate state.

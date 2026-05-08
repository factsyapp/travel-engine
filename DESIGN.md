# Wayfind — Design Brief

> A one-page reference for the visual language. Everything we build follows this.

## Concept

**The Clean Travel Planner.** Wayfind follows an Airbnb-inspired design language —
clean white surfaces, normal sans-serif text, and a coral accent. The interface
is straightforward, professional, and feels like a modern travel platform.

---

## Palette

The app lives on **pure white**, with light gray (#F7F7F7) for secondary surfaces.

| Token              | Use                                         |
| ------------------ | ------------------------------------------- |
| `--paper`          | App background. White.                      |
| `--paper-deep`     | Secondary surfaces, hover states. #F7F7F7   |
| `--surface`        | Cards, inputs. White.                       |
| `--surface-strong` | Inset zones, strong backgrounds. #F0F0F0    |
| `--ink`            | Headlines, primary text. #222222            |
| `--ink-soft`       | Body copy. #484848                          |
| `--ink-muted`      | Labels, metadata, placeholders. #717171     |
| `--rule`           | Borders, dividers. #EBEBEB                  |
| `--accent`         | Coral/rose. #FF385C. Primary CTA color.     |
| `--accent-deep`    | Hover accent. #E31C5F                       |

**Status colors** — green (#008A05), amber (#C17900), red (#C13515).

---

## Typography

| Role     | Family       | Why                                          |
| -------- | ------------ | -------------------------------------------- |
| Body     | **Inter**    | Clean, neutral, Airbnb-style sans-serif      |
| Display  | **Inter**    | Same family, heavier weight for headings     |
| Mono     | **Geist Mono** | Numbers, prices, times                    |

**Heuristics:**
- All text is Inter. Headings use font-semibold (600).
- No serif fonts, no italic emphasis in UI chrome.
- Numbers in tables/timelines use tabular-nums.

---

## Spacing & rhythm

4px base. Use 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64.

Clean layouts with consistent spacing. Generous padding inside cards.

---

## Radius

| Element             | Radius |
| ------------------- | ------ |
| Cards, panels       | 12px   |
| Buttons, inputs     | 12px   |
| Pills, chips, badges | full  |
| Large cards         | 16px   |

---

## Elevation

Minimal shadows. Borders do most of the work.

```
--shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.08);
--shadow-md: 0 2px 4px rgba(0, 0, 0, 0.04), 0 6px 20px rgba(0, 0, 0, 0.06);
```

---

## Motion

| Token       | Curve                                    | Duration |
| ----------- | ---------------------------------------- | -------- |
| `ease-soft` | `cubic-bezier(0.16, 1, 0.3, 1)`         | 200ms    |

Minimal, functional motion. No decorative animations.

---

## Component principles

- **Dark fills for selected states.** Selected pills/segments are dark (#222) with white text.
- **Coral accent for primary CTAs.** The #FF385C color is used for the main action button.
- **Clean rounded inputs.** All form fields have 12px radius, gray borders.
- **Pill-style chips.** Vibes, links, and badges use rounded-full.
- **Subtle hover states.** Gray backgrounds on hover, no dramatic color changes.

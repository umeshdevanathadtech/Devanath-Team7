# Design system

Warm, calm, precise. Anthropic-style warmth, Nothing-style precision, ADTECH Tangerine as the one accent.

| Token | Value | Use |
|---|---|---|
| Canvas | `#F7F6F2` + faint dot grid | Page background |
| Card | `#FFFFFF`, `1px #E4E2DD`, soft shadow | Sections, tiles |
| Stone | `#F1EFEA` | Wells, inputs, chips |
| Ink | `#44403C` | Text, filled buttons, gauges |
| Slate | `#57534E` | Secondary text |
| Silver | `#857F78` | Labels, axes |
| Tangerine | `#F26522` (hover `#D95314`, text on tint `#C2410C`, tint `#FFF3EC`) | Primary action, progress, attention |

## Rules
- No pure black. No green, red, amber or purple. Status is shown with icons, fills and words.
- Radii: cards `rounded-2xl`, inner tiles `rounded-xl`, buttons and pills fully round.
- Numbers use tabular numerals in the page font. No dot-matrix fonts, no sparklines.
- Motion is short and meaningful: staggered fade-in, animated gauges and bars, dashed flow lines. Respect `prefers-reduced-motion`.
- Layout: content max width 1360 to 1440 px, side padding 16, 24, 40 px. Check 375, 768, 1024, 1280, 1366, 1920, 2560 and 3840 px; no horizontal scroll. From 1900 px up the page scales with CSS `zoom` (1.15, 1.5 at 2400 px, 2.1 at 3200 px) for projectors and 4K.
- Every control has a visible focus ring and an accessible name.
- Copy is plain and short. No jargon, no placeholder text.

## Components
Gauge, Ring, RiskGrid, LoopDiagram, Gantt, MergeFlow (all in `archive/src-v7/exec/viz.jsx`), Hitl badge, Pill, Avatar, Sec (numbered section card).


## RABA 7 badge
Orange glass pill (`.raba-badge` in `theme.css`): gradient `#F26522` to a light tangerine at 70-90% opacity, `backdrop-filter: blur(14px)`, a white top gloss, a 1px translucent white edge and a soft orange shadow. Text is white, "RABA" in 700 weight with wide letter-spacing, the "7" in a small glass circle. It is the one place the accent is used as a large fill.

## Avatars
Portraits are SVG illustrations defined in the `FACES` table in `page1.jsx`, keyed by initials (skin, hair, style, extras, clothing, background). Add a person by adding one row. Unknown initials fall back to a letter badge. To use real photos instead, replace the `Avatar` component's SVG with an `<img>` and only use photos you have the right to use.

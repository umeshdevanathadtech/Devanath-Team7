---
name: raba7-design-system
description: Keep every screen consistent, calm and readable from phone to wide screen. Use when adding or changing any screen or component.
---

# RABA 7 design system

**Brief item:** Design · Look, feel and responsive rules

## Purpose
Keep every screen consistent, calm and readable from phone to wide screen.

## When to use
Use when adding or changing any screen or component.

## Inputs
- screen requirements

## How it works
1. Colours: Tangerine #F26522 (hover #D95314, tint #FFF1E9, soft #FF8A4C), Ink #0B0B0C, Slate #55555A, Silver #8E8E8A, canvas #F4F4F2; dark glass for key numbers.
2. Shapes: cards 24-28px squircle, inner tiles 18-20px, pills fully round.
3. Type: Plus Jakarta Sans for text; Doto dot-matrix for numbers; JetBrains Mono for ids.
4. Spacing: 4/8 grid; cards p-5 to p-8; 12-20px gaps; line height 1.3-1.5.
5. Breakpoints: phone <640, tablet 640-1023, laptop 1024-1535, wide >=1536 (two columns only here).
6. Interaction over reading: tap to reveal, replay, sliders; summaries first, detail on demand.
7. Motion: short rise/pop only; respect reduced motion.
8. No lorem ipsum. Use the 8 InnovateX ideas only.
9. Test at 375, 768, 1440, 1920 with no sideways scroll.

## Output
Consistent components: Card, Pill, Seg, Acc, Stepper tabs, CritBars, Trail, Roadmap, modals.

## Guardrails
- Visible focus, 44px tap targets, labels on controls, Esc closes overlays, never colour alone.
- Text must not be clipped; truncate only with a title or a reveal.

## Design rules
See above.

## Acceptance checks
- No horizontal overflow; modal fits; keyboard can reach every action.

## Where it lives in the code
src/head.html (Tailwind tokens); src/pages.jsx; src/app.jsx

## Standards this skill follows
- **AI standard:** transparency (say what the AI did and why), human oversight (a person can override and decides anything consequential), accountability (an owner for every output), privacy (sample data only, no personal data to outside services), record-keeping (log inputs, outputs and who changed what). Principles drawn from NIST AI RMF 1.0, ISO/IEC 42001 and Microsoft's Guidelines for Human-AI Interaction.
- **Professional standard:** requirements traceable to the InnovateX brief (ISO/IEC/IEEE 29148 practice), human-centred design (ISO 9241-210), accessibility target WCAG 2.2 AA, software quality (ISO/IEC 25010).
- Alignment is by intent. No certification is claimed.

## Current pages (v8.2)
For Page 1 and Page 2 the palette is warm alabaster, white cards, charcoal grey ink `#44403C` and one Tangerine `#F26522` accent. No pure black, no sparklines, no dot-matrix numerals. Full tokens are in `docs/DESIGN-SYSTEM.md`.

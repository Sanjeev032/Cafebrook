---
name: "Espresso Nook"
description: "Warm, tactile, minimal editorial design system for an independent neighborhood coffee shop."
---

## Overview

Espresso Nook is an independent neighborhood coffee bar and bakery built around unhurried hospitality, seasonal craft, and tactile warmth. The interface feels human-made and editorial—never a generic template—pairing warm linen paper surfaces with roasted terracotta accents, sage botanicals, soft organic corners, and understated micro-interactions that reward attention without ever competing with the coffee.

## Colors

The palette is anchored in warm linen (`#FDF9F3`) and toasted oat (`#F7F3ED`) surfaces paired with roasted espresso terracotta (`#7E3316` / `#9C4A2B`) for primary actions and sage olive (`#52634C`) for seasonal and botanical highlights.

- **Primary:** Roasted terracotta for primary CTAs, active navigation states, and featured callouts.
- **Secondary:** Sage olive for open-now status indicators, dietary/botanical notes, and quiet supporting accents.
- **Surfaces:** Warm linen and layered oat containers create gentle tonal separation without heavy shadows.

```yaml
colors:
  primary: "#7E3316"
  on-primary: "#FFFFFF"
  primary-container: "#9C4A2B"
  on-primary-container: "#FFD5C7"
  secondary: "#52634C"
  on-secondary: "#FFFFFF"
  secondary-container: "#D5E8CA"
  on-secondary-container: "#253420"
  error: "#BA1A1A"
  on-error: "#FFFFFF"
  error-container: "#FFDAD6"
  on-error-container: "#93000A"
  background: "#FDF9F3"
  on-background: "#1C1C18"
  surface: "#FDF9F3"
  surface-dim: "#DDDAD4"
  surface-bright: "#FDF9F3"
  surface-container-lowest: "#FFFFFF"
  surface-container-low: "#F7F3ED"
  surface-container: "#F1EDE7"
  surface-container-high: "#EBE8E2"
  surface-container-highest: "#E6E2DC"
  on-surface: "#1C1C18"
  surface-variant: "#F8DDD4"
  on-surface-variant: "#55433D"
  outline: "#88726B"
  outline-variant: "#DBC1B9"
  inverse-surface: "#31302D"
  inverse-on-surface: "#F4F0EA"
  inverse-primary: "#FFB59B"
  scrim: "#1C1C18"
```

## Typography

**Fraunces** brings soft, expressive editorial warmth to headlines and drink titles, paired with **Proza Libre** for open, highly legible body copy and **Fragment Mono** for prices, hours, and roast details.

```yaml
typography:
  display-lg:
    fontFamily: "Fraunces"
    fontSize: 56px
    fontWeight: 600
    lineHeight: 62px
    letterSpacing: -0.75px
  display-lg-mobile:
    fontFamily: "Fraunces"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 38px
    letterSpacing: -0.4px
  display-sm:
    fontFamily: "Fraunces"
    fontSize: 40px
    fontWeight: 500
    lineHeight: 46px
    letterSpacing: -0.5px
  display-sm-mobile:
    fontFamily: "Fraunces"
    fontSize: 28px
    fontWeight: 500
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Fraunces"
    fontSize: 32px
    fontWeight: 500
    lineHeight: 38px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Fraunces"
    fontSize: 24px
    fontWeight: 500
    lineHeight: 30px
    letterSpacing: -0.15px
  title-lg:
    fontFamily: "Proza Libre"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Proza Libre"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 27px
    letterSpacing: 0px
  body-md:
    fontFamily: "Proza Libre"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Proza Libre"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Fragment Mono"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0.4px
```

## Layout & Spacing

A **Fixed-Max-Width Grid** (max 1200px) on desktop with generous outer margins and a fluid single-column stack on mobile. A strict 8px base rhythm (with a 4px half-step) keeps internal component padding distinct from generous section breathing room.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 48px
  section-lg: 80px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy relies on **tonal layers** (`surface` → `surface-container-low` → `surface-container`) and crisp **1px hairline borders** (`outline-variant`), with zero drop shadows. Interactive cards signal focus through a subtle background warmth shift and border darkening rather than floating shadows.

## Shapes

Soft organic corners balance architectural clarity with neighborhood warmth: `8px` for buttons and inputs, `12px` for editorial cards and image frames, and `9999px` for status pills and category filter chips.

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is understated, tactile, and grounded—never flashy. Interactive controls respond immediately with subtle color shifts and a gentle `0.98` press scale, while page sections and scroll-revealed elements settle into place smoothly using `transform` and `opacity` only. All animations honor `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  press-feedback:
    duration: 90ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 420ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  page-transition:
    duration: 280ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
```

## Voice & Content Strategy

Warm, sensory, and direct—like a knowledgeable barista speaking across the counter.

- **Tone:** Welcoming, grounded, specific. Avoids hype words ("elevate", "curated", "artisan perfection").
- **Capitalisation:** Sentence case for headings, buttons, and descriptions; title case for named signature drinks and pastries.
- **Action labels:** Verb-led and concrete ("Explore the menu", "Get directions", "Send a note").
- **Numbers & prices:** Monospace tabular figures (`$5.50`, `7:00 AM – 4:00 PM`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`

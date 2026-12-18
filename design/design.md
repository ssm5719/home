---
name: "LAB241 Editorial Hardware & AI System"
description: "Warm minimal editorial design system for LAB241, pairing generous whitespace and crisp Swiss-inspired typography with restrained industrial orange accents."
---

## Overview

LAB241 builds lecture recording hardware, video management software, and AI lecture translation systems in Korea. The interface balances hardware engineering precision with calm, unhurried editorial clarity—avoiding noisy corporate clichés through generous 130–180px section rhythm, warm off-white surfaces, and restrained use of industrial orange exclusively for primary actions and subtle directional markers.

The primary audience splits evenly between prospective institutional buyers (universities, hospitals, academies, corporate and public sector teams) and active sales-consultation clients reviewing solution depth and verified case studies.

## Colors

The palette is anchored by a warm off-white canvas (`#FAFAF8`) and deep charcoal-black ink (`#1D1D1F`), with `#F1F0EC` reserved for featured full-bleed solution bands and `#1D1D1F` for the closing inquiry band. Industrial orange (`#F39800`) is the sole accent color, used sparingly on primary buttons (always paired with `#1D1D1F` text for WCAG AA contrast) and small structural markers. Light mode is the default, with a deliberate dark mode palette available via the header toggle.

```yaml
colors:
  accent: "#F39800"
  on-accent: "#1D1D1F"
  light:
    primary: "#1D1D1F"
    on-primary: "#FAFAF8"
    surface: "#FAFAF8"
    on-surface: "#1D1D1F"
    surface-alt: "#F1F0EC"
    on-surface-alt: "#1D1D1F"
    surface-card: "#FFFFFF"
    on-surface-card: "#1D1D1F"
    surface-muted: "#E8E6E1"
    on-surface-muted: "#474649"
    muted: "#5F5E60"
    outline: "#D8D6D0"
    outline-strong: "#1D1D1F"
    accent-text: "#9E6100"
  dark:
    primary: "#FAFAF8"
    on-primary: "#1D1D1F"
    surface: "#161618"
    on-surface: "#F5F5F3"
    surface-alt: "#1D1D1F"
    on-surface-alt: "#F5F5F3"
    surface-card: "#222225"
    on-surface-card: "#F5F5F3"
    surface-muted: "#2C2C30"
    on-surface-muted: "#C8C6C8"
    muted: "#ACAAAD"
    outline: "#38383C"
    outline-strong: "#F5F5F3"
    accent-text: "#F39800"
```

## Typography

**Noto Sans KR** carries all Korean and English headlines, body copy, and UI labels with clean geometric neutrality. **IBM Plex Sans** in a light 300 weight is reserved for large metric numerals and technical file/index labels, giving numbers an architectural, instrument-grade presence. Every display and headline level above 32px defines a `-mobile` counterpart.

```yaml
typography:
  display-xl:
    fontFamily: "Noto Sans KR"
    fontSize: 64px
    fontWeight: 700
    lineHeight: 78px
    letterSpacing: -1.5px
  display-xl-mobile:
    fontFamily: "Noto Sans KR"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 42px
    letterSpacing: -0.8px
  display-lg:
    fontFamily: "Noto Sans KR"
    fontSize: 48px
    fontWeight: 700
    lineHeight: 60px
    letterSpacing: -1.0px
  display-lg-mobile:
    fontFamily: "Noto Sans KR"
    fontSize: 30px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.6px
  display-stat:
    fontFamily: "IBM Plex Sans"
    fontSize: 44px
    fontWeight: 300
    lineHeight: 52px
    letterSpacing: -1.0px
  display-stat-mobile:
    fontFamily: "IBM Plex Sans"
    fontSize: 28px
    fontWeight: 300
    lineHeight: 34px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Noto Sans KR"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 46px
    letterSpacing: -0.7px
  headline-lg-mobile:
    fontFamily: "Noto Sans KR"
    fontSize: 26px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.4px
  headline-md:
    fontFamily: "Noto Sans KR"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 38px
    letterSpacing: -0.4px
  title-lg:
    fontFamily: "Noto Sans KR"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.3px
  title-md:
    fontFamily: "Noto Sans KR"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: -0.2px
  body-lg:
    fontFamily: "Noto Sans KR"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: -0.1px
  body-md:
    fontFamily: "Noto Sans KR"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Noto Sans KR"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Noto Sans KR"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
  label-sm:
    fontFamily: "Noto Sans KR"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.1px
  mono-sm:
    fontFamily: "IBM Plex Sans"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
```

## Layout & Spacing

Desktop layouts use a 1440px reference viewport with a 1200px centered content container (plus full-bleed 1440px bands for the hero, featured Solution 01, and closing inquiry section). Mobile layouts target 390px with 20px horizontal gutters. Section vertical padding is 1.5x standard corporate cadence (144px–160px on desktop, 72px–96px on mobile) to preserve calm breathing room.

```yaml
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  3xl: 64px
  section-mobile: 80px
  section-desktop: 144px
```

## Elevation & Depth

Surfaces rely primarily on subtle tonal shifts (`#FAFAF8` → `#F1F0EC` → `#FFFFFF`) and 1px hairline borders (`outline`) rather than heavy drop shadows. Only the floating macOS-style preview windows in the hero use soft ambient elevation to convey 3D spatial depth between foreground and background layers.

## Shapes

Corners are crisp and architectural and follow the 4px grid: 8px for buttons, 12px for cards, 16px for media frames and macOS-style preview windows, and full pill (`9999px`) exclusively for product tags and status chips.

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 20px
  full: 9999px
```

## Motion & Micro-interaction

Hero preview windows float gently in place (no rotation) on staggered 4.5s–6.5s vertical cycles (8–10px amplitude). Hovering or tapping a window scales it subtly, reveals an `#F39800` border, plays its preview loop, and expands a one-line description with a smooth-scroll link. Background hero numbers drift slowly horizontally. All motion is disabled when `prefers-reduced-motion: reduce` is active.

```yaml
motion:
  state-change:
    duration: 180ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 280ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

All copy uses polite, composed Korean `~합니다` declarative endings. Exclamation marks and emojis are strictly prohibited. Product names (`LABY-COS`, `Laby Transfer`, `이서당 3.0`, `LABY-CMS`, `LABY CDN`, `SIMGO`, `클라우드러닝`, `Transfer Duet`) appear verbatim. Metrics use tabular numerals (`tabular-nums`) and `IBM Plex Sans` Light for large display figures.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`

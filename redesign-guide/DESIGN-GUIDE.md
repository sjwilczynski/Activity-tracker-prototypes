# Design 0 — Redesign Reference Guide

## Screenshots

| Page | Light | Dark |
|------|-------|------|
| Login | ![](login-light.png) | ![](login-dark.png) |
| Dashboard | ![](dashboard-light.png) | ![](dashboard-dark.png) |
| Charts | ![](charts-light.png) | ![](charts-dark.png) |
| Activity List | ![](activity-list-light.png) | ![](activity-list-dark.png) |
| Compare | ![](compare-light.png) | ![](compare-dark.png) |
| Settings | ![](settings-light.png) | ![](settings-dark.png) |

---

## Typography

- **Primary font**: Bricolage Grotesque (variable, optical sizing enabled, weight 200–800)
- **Base size**: 16px root
- Page headings use a **gradient text fill** — blends from foreground color into the primary blue, creating a subtle two-tone effect rather than flat text
- Uppercase date labels above the heading use extra-wide letter-spacing (`0.18em`) and bold weight at a small size — gives a "category stamp" feel

## Color Palette

### Light Mode
- **Background**: warm off-white `#FAF5EE` with a multi-stop gradient (subtle blush/sage tones)
- **Card surfaces**: near-white `#FEFDFB`
- **Primary**: steel blue `#5085BE`
- **Secondary / Muted**: icy blue `#EDF3FA`
- **Destructive**: crimson `#d4183d`
- **Borders**: soft blue-gray `#D8E4EE`
- **Sidebar**: `#F8FAFC` with its own border color `#E2EBF3`

### Dark Mode
- **Background**: deep navy `#1a1a2e` with a gradient (dark blue-purple tones)
- **Card surfaces**: dark blue-gray `#1e2942`
- **Primary**: lighter blue `#6b9fd4`
- **Secondary / Muted**: `#253550`
- **Borders**: `#2d3f5e`

### Chart Colors (5-color system)
Light: terracotta `#D4764E`, steel blue `#5085BE`, forest `#1E7A4E`, amber `#D4A03C`, rose `#CD6078`
Dark: brighter/softer variants of the same hues

## Stat Cards (Dashboard)

- Each card has a **colored left border** (3px) using its associated chart color — blue for totals, green for weekly, amber for monthly, rose for last activity
- Icon containers use the same chart color as both background tint and icon color
- Stat values are rendered in the chart color, not the foreground color
- Cards use the **bloom-hover** effect: `translateY(-2px)` lift with a soft blue-tinted shadow on hover
- In dark mode, the hover shadow shifts to darker tones to avoid light bleeding

## Card System

- Large border radius (`rounded-2xl` / `0.75rem` base)
- Resting state has a very subtle composite shadow (barely visible)
- On hover: border color shifts to a lighter blue, shadow expands significantly, and card lifts `1.4px`
- Dark mode hover uses a darker border (`#3a5478`) and deeper shadow to prevent light-on-dark border artifacts

## Button Variants & Interactions

### Primary (gradient)
- 135-degree gradient from `#5085BE` to `#4272A8`
- Hover: brightness increase; Active: scale down to `0.97`
- Drop shadow with blue tint

### Destructive (Delete All)
- Solid red background
- **Icon shake on hover**: the trash icon does a quick wiggle animation (horizontal translate + rotation), communicating "are you sure?" while the background darkens slightly
- This is a deliberate design choice — destructive actions get a micro-interaction that creates a moment of pause

### Outline (Export, Upload)
- Card-colored background with border
- Hover: fills with muted blue background, border shifts to lighter blue

### Ghost (inline edit/delete icons)
- No visible resting state
- **Edit button hover**: primary-tinted background (`primary/10`) + text shifts to primary color + scale pop to `1.10`
- **Delete button hover**: destructive-tinted background (`destructive/10`, brighter `red-500/15` in dark mode) + scale pop to `1.10`
- Both have `active:scale-95` press-down feedback
- In dark mode, the delete icon uses `red-400` instead of the theme destructive color (which is too dark to see on dark surfaces)

## Activity List

- Rows are grouped by month with a **tinted header bar** — icy blue background with uppercase bold tracking and the primary color
- Row hover uses a secondary-tinted background; the inline action buttons are designed to visually "pop out" from this with their own distinct hover color
- Intensity badges use a pill shape with activity-specific background/text color pairs
- Activity icons sit in colored circles with a very low-opacity tint (`color + 18` hex suffix = ~9% opacity)

## Sidebar

- Fixed left panel with its own background and border colors
- Active nav item: filled primary background with white text, `rounded-lg`
- User section at bottom with initials avatar, name, and sign-out button
- Logo area at top with app icon + title + subtitle

## Date Inputs

- Native `<input type="date">` with a Lucide calendar icon positioned inside (absolute left)
- Day-of-week label shown below the input as helper text
- In dark mode, the native webkit calendar picker indicator is inverted (`filter: invert(0.8)`) to match the theme

## Login Screen

- Centered card on the full background (no sidebar, no header)
- Logo block: rounded square with primary background + bold initials, app name below as heading, subtitle as muted text
- Google OAuth button as the primary social login option (outline variant, full width)
- "OR" separator between social and email/password form
- Sign In button uses the primary (default) variant, full width
- Toggle link at bottom to switch between Sign In / Sign Up — uses primary color with underline on hover
- The card inherits all card hover behavior (border shift, shadow lift) even on this standalone page

## Loading Screen

- Centered logo block with a breathing animation (scale pulse between 1.0–1.05 with opacity fade)
- Three bouncing dots below with staggered delays
- Uses Motion (framer-motion) for entrance animations

## Page Entrance Animations

- Dashboard heading fades in with a slight upward slide (`y: -8` to `0`)
- Stat cards stagger in with downward slide (`y: 14` to `0`) with `0.055s` delay between each
- Easing: `[0.25, 0.46, 0.45, 0.94]` — a custom ease-out curve

## Empty States

- Centered icon in a rounded container with secondary background
- Bold heading + muted description below
- Used consistently across Activity List (no results) and Compare (no periods)

## Dark Mode Strategy

- Not a simple inversion — carefully remapped colors for each surface level
- Background uses gradient tones (navy/dark-blue) instead of flat black
- Cards are darker than background but with enough contrast to read as distinct surfaces
- Primary blue shifts lighter in dark mode for adequate contrast
- Destructive colors use oklch for precise dark-mode tuning
- Chart colors shift to brighter/softer variants
- Heading gradient reverses direction: light foreground blending into lighter blue

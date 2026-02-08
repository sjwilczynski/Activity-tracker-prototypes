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

### Activity Colors
Each activity type has a dedicated color used for icons, chart bars, and pie slices:
- jogging: terracotta `#D4764E`, swimming: steel blue `#5085BE`, cycling: forest `#1E7A4E`
- football: rose `#CD6078`, yoga: amber `#D4A03C`, hiking: sage `#5BA37C`
- basketball: violet `#8b5cf6`, tennis: cyan `#06b6d4`, **sick: dusty mauve `#8b7ea3`**
- Sick uses a `Thermometer` icon from Lucide; all other unmapped activities fall back to `#94a3b8`

### Chart Colors (5-color CSS variable system)
Light: `--chart-1` terracotta `#D4764E`, `--chart-2` steel blue `#5085BE`, `--chart-3` forest `#1E7A4E`, `--chart-4` amber `#D4A03C`, `--chart-5` rose `#CD6078`
Dark: brighter/softer variants — `#e8956b`, `#6b9fd4`, `#4dab6e`, `#e8bf5a`, `#e0839a`
These CSS variables are used for stat card accents and chart summary cards so colors auto-adapt to the active theme

## Stat Cards (Dashboard)

- Each card has a **colored left border** (3px) using CSS variable chart colors — `--chart-2` (blue) for totals, `--chart-3` (green) for weekly, `--chart-4` (amber) for monthly, `--chart-5` (rose) for last activity
- Icon containers use `color-mix(in srgb, var(--chart-N) 12%, transparent)` for the background tint, with the chart color for the icon — this auto-adapts to both light and dark themes
- Stat values are rendered in the chart CSS variable color, not the foreground color
- Cards use the **bloom-hover** effect: `translateY(-2px)` lift with a soft blue-tinted shadow on hover
- In dark mode, the hover shadow uses a dual-layer approach: a faint blue tint (`rgba(107,159,212,0.08)`) plus a darker base shadow, preserving the lift effect against dark backgrounds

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
- Row hover uses a secondary-tinted background
- **Inline action buttons (edit/delete) are hidden by default** (`opacity-0`) and revealed on row hover or focus-within (`group-hover:opacity-100`, `group-focus-within:opacity-100`) — this reduces visual noise while keeping buttons keyboard-accessible
- Intensity badges use a pill shape with activity-specific background/text color pairs
- Activity icons sit in colored circles with a very low-opacity tint (`color + 18` hex suffix = ~9% opacity)

## Date Formatting

- All displayed dates use a human-readable format: `"Jan 25, 2026"` (via `toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })`)
- This applies to: dashboard Recent Activities, dashboard stat card subtitles, activity list rows (desktop + mobile)
- Date **inputs** use the native `<input type="date">` which renders in the browser's locale format — these are intentionally left as-is
- A shared `formatDate()` helper in `utils/activity-helpers.tsx` ensures consistency

## Sidebar

- Fixed left panel with its own background and border colors
- Active nav item: filled primary gradient background with white text, `rounded-xl`, blue-tinted shadow
- User section at bottom with initials avatar, name, and sign-out button
- Logo area at top with app icon + title + subtitle; the subtitle "Track your progress" uses the `text-primary` class (not a hardcoded hex) so it adapts to theme changes

## Tabs (Settings Page)

- Tab list uses `bg-muted` container with `rounded-xl` and 3px padding
- **Active tab** has: `bg-card` background, `shadow-sm` elevation, `font-semibold` weight, and a **2px bottom border in the primary color** (`border-b-primary`) — this combination creates a strong visual signal
- Inactive tabs use `text-muted-foreground` for a clear contrast with the active state
- In dark mode, the active tab uses `bg-input/30` with the same primary bottom border

## Charts

- Bar chart uses `radius={[6, 6, 0, 0]}` for rounded top corners, matching the app's overall rounded design language
- Summary stat cards on the Charts page use CSS variable colors (`var(--chart-1)`, `var(--chart-2)`, `var(--chart-3)`) for border accents and value text — these auto-adapt to light/dark theme
- Pie chart outer ring assigns colors from the `COLORS` array which maps to activity colors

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

## Content Width Constraints

- **Compare page**: The selection controls card and the empty-state card are constrained to `max-w-4xl` — this prevents them from stretching uncomfortably wide on large screens
- The chart and metrics cards below are **not** constrained — data visualizations benefit from full available width
- **Settings page**: The entire `Tabs` container is constrained to `max-w-4xl`, keeping the tables and forms at a comfortable reading width

## Dashboard Log Activity Form

- Two-row layout: the date input and activity select sit side-by-side in a `grid sm:grid-cols-2`, with the submit button on a second row right-aligned
- The "Add with Details" outline button sits in the card header alongside the title
- Submit button uses `w-full sm:w-auto px-8` — full width on mobile, auto-sized with generous padding on desktop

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

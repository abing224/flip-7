---
name: Flip 7 Digital
colors:
  surface: '#fefae7'
  surface-dim: '#dedac8'
  surface-bright: '#fefae7'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f8f4e1'
  surface-container: '#f2eedb'
  surface-container-high: '#ece8d6'
  surface-container-highest: '#e7e3d0'
  on-surface: '#1d1c11'
  on-surface-variant: '#3d4947'
  inverse-surface: '#323124'
  inverse-on-surface: '#f5f1de'
  outline: '#6c7a77'
  outline-variant: '#bcc9c6'
  surface-tint: '#006a61'
  primary: '#006a61'
  on-primary: '#ffffff'
  primary-container: '#2eb5a7'
  on-primary-container: '#00413b'
  inverse-primary: '#5ddacb'
  secondary: '#9c4400'
  on-secondary: '#ffffff'
  secondary-container: '#fe8438'
  on-secondary-container: '#652a00'
  tertiary: '#bb152c'
  on-tertiary: '#ffffff'
  tertiary-container: '#ff797a'
  on-tertiary-container: '#780015'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#7cf7e7'
  primary-fixed-dim: '#5ddacb'
  on-primary-fixed: '#00201d'
  on-primary-fixed-variant: '#005049'
  secondary-fixed: '#ffdbca'
  secondary-fixed-dim: '#ffb68f'
  on-secondary-fixed: '#331200'
  on-secondary-fixed-variant: '#773200'
  tertiary-fixed: '#ffdad8'
  tertiary-fixed-dim: '#ffb3b1'
  on-tertiary-fixed: '#410007'
  on-tertiary-fixed-variant: '#92001c'
  background: '#fefae7'
  on-background: '#1d1c11'
  surface-variant: '#e7e3d0'
typography:
  display-lg:
    fontFamily: Bricolage Grotesque
    fontSize: 72px
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Bricolage Grotesque
    fontSize: 40px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-lg-mobile:
    fontFamily: Bricolage Grotesque
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  card-number:
    fontFamily: Bricolage Grotesque
    fontSize: 64px
    fontWeight: '800'
    lineHeight: '1'
  body-lg:
    fontFamily: Work Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Work Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-caps:
    fontFamily: Space Grotesk
    fontSize: 14px
    fontWeight: '700'
    lineHeight: '1'
    letterSpacing: 0.1em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  card-gap: 1rem
  section-padding: 2rem
  container-max: 1200px
  card-aspect-ratio: 2.5 / 3.5
---

## Brand & Style

The design system for this web app captures the high-energy, "press-your-luck" spirit of the physical card game. The brand personality is vibrant, approachable, and distinctly retro-modern, blending 1970s game show aesthetics with clean, contemporary digital interactions. 

The visual style is **Tactile / Modern**, focusing on the physical sensation of cards. We use layered depth, card-themed containers with ornate inner borders, and high-saturation color blocking to differentiate game states. The goal is to evoke the excitement of a premium digital tabletop experience where every card flip feels substantial and rewarding.

## Colors

The palette is derived directly from the physical game’s color-coded mechanics to ensure instant player recognition:

- **Primary (Teal/Mint):** Used for the main app background and standard number cards. It provides a calming yet fresh base for the more energetic colors.
- **Secondary (Orange/Sunburst):** Reserved for multipliers and "add-on" cards, signaling growth and score potential.
- **Tertiary (Bold Red):** Used for high-stakes action cards like "Second Chance" or critical UI errors/warnings.
- **Action Blue & Green:** Dedicated to "Freeze" and "Flip" utility cards respectively.
- **Neutral:** An "off-white" or cream parchment tone used for card faces and backgrounds to reduce eye strain compared to pure white.

## Typography

This design system utilizes a high-contrast typographic hierarchy to mirror the bold, outlined numbers of the physical cards.

- **Headlines:** Use **Bricolage Grotesque** for its quirky, retro-geometric character. It handles the "fun" and "vibrant" requirements while remaining legible at large scales.
- **Body:** **Work Sans** provides a reliable, neutral counterpoint to the expressive headlines, ensuring rules and game logs are easy to read.
- **Labels & Data:** **Space Grotesk** is used for card labels and technical stats (e.g., "THE OP GAMES" or "MULTIPLIER") to give a slight technical, modern edge to the retro aesthetic.

**Text Styling:** Important card numbers should utilize a thick dark stroke (2-3px) and an inner drop shadow to mimic the printed depth of the physical deck.

## Layout & Spacing

The layout follows a **fluid grid** model designed to mimic a tabletop. 

- **Desktop:** Cards are arranged in a dynamic horizontal "hand" or a 12-column grid for the player's "board."
- **Mobile:** The layout reflows to a vertical scroll for the board, with a fixed-bottom horizontal carousel for the player's active hand.
- **Rhythm:** We use an 8px base unit. Gaps between cards are kept tight (16px) to maximize screen real estate for card art. Margins are generous (32px+) on the sides of the screen to focus the eye on the central "play area."

## Elevation & Depth

To achieve the "premium digital tabletop" feel, depth is created through:

1.  **Ambient Shadows:** Cards use a dual-shadow approach: a tight, dark shadow for "resting" on the board and a large, soft, diffused shadow (blur: 20px, opacity: 0.15) when hovered or "picked up" for play.
2.  **Tonal Layers:** The play surface (teal background) sits at the lowest elevation. The "Board" area is a slightly darker container, and cards represent the highest elevation.
3.  **Inner Glows:** Card containers use a subtle inner glow (white, 10% opacity) to simulate the sheen of a high-quality linen finish or laminated cardstock.

## Shapes

The shape language is defined by the **Rounded (0.5rem)** setting, which perfectly matches the corner radius of standard playing cards.

- **Cards:** Use `rounded-lg` (1rem) to emphasize their tactile nature.
- **Buttons:** Use pill-shaped (rounded-full) styling to contrast against the rectangular cards.
- **Inner Borders:** All cards feature a secondary internal border (2px stroke) inset by 8px, creating the "frame" effect seen in the reference material.

## Components

### Cards
The core of the UI. Each card must have a high-contrast border and a "face" that changes color based on type (Teal for Numbers, Orange for Multipliers, Red for Action). The internal "half-circle" notches at the top and bottom of the reference cards should be treated as decorative SVG masks or overlays.

### Buttons
Primary action buttons (e.g., "FLIP," "STAY") use the Secondary Orange color with a heavy 4px bottom-offset shadow to create a "pressable" physical button look. Typography should be `label-caps`.

### Chips & Badges
Used for score multipliers or status effects. These should be circular, using the `Action Blue` color, with a white 2px border to stand out against the card faces.

### Input Fields
Used for player names or room codes. Keep these clean with a solid 2px border and a background color matching the Neutral cream tone.

### Modals
Modals (for "Bust" or "Win" states) should take over the screen with a heavy background blur (Glassmorphism) and a centered card-style container that uses `headline-lg` for the result.
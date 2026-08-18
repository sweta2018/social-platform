# Design System Specification
**Project Code Name:** Project Aura
**Author:** Design System Agent

## 1. Color Tokens
The palette relies on stark contrasts and deep blacks to make media colors pop.
- **Background (Base):** `#050505` (Deepest Black)
- **Surface (Cards/Modals):** `#121212` (Elevated Black)
- **Primary (Accent):** `#FFFFFF` (Stark White for primary actions to stand out)
- **Secondary (Muted Accent):** `#888888` (Neutral Gray)
- **Text (Primary):** `#F3F4F6` (Off-white for readability)
- **Text (Muted):** `#9CA3AF`
- **Border/Divider:** `#27272A`
- **Success:** `#10B981` (Emerald)
- **Warning:** `#F59E0B` (Amber)
- **Error:** `#EF4444` (Rose)

## 2. Typography System
**Primary Font:** *Inter* or *Neue Montreal* (A highly legible, geometric sans-serif for UI elements).
**Display/Editorial Font:** *Playfair Display* or *Ogg* (A high-contrast serif for user names, major headers, and stylized text).

**Hierarchy:**
- **Display 1 (Serif):** 48px, Bold, -2% Tracking (Hero Names, Major Titles)
- **Heading 1 (Sans):** 32px, Semi-Bold, -1% Tracking (Section Titles)
- **Heading 2 (Sans):** 24px, Medium (Sub-sections)
- **Body 1 (Sans):** 16px, Regular, 150% Line Height (Captions, Bios)
- **Body 2 / Muted (Sans):** 14px, Regular (Timestamps, Metadata)
- **Label (Sans - Uppercase):** 12px, Bold, 10% Tracking (Buttons, Tabs)

## 3. Spacing System
Based on a strict 4pt/8pt grid.
- `space-1`: 4px
- `space-2`: 8px
- `space-3`: 12px
- `space-4`: 16px
- `space-6`: 24px
- `space-8`: 32px
- `space-12`: 48px
- `space-16`: 64px

## 4. Shapes & Borders
- **Border Radius:** `0px` (Square, brutalist approach) for primary buttons and image containers.
- **Exceptions:** `9999px` (Fully rounded) only for small status indicators or floating action pills.

## 5. Shadows & Elevation
Instead of shadows (which look muddy on black backgrounds), we use subtle borders and opacity changes to show elevation.
- **Elevation 0:** Background `#050505`
- **Elevation 1:** Surface `#121212` with a 1px solid border `#27272A`
- **Elevation 2 (Floating/Modals):** Surface `#1A1A1A` with a 1px solid border `#3F3F46` + backdrop-filter blur(12px).

## 6. Component Blueprints

### Primary Button
- **Background:** `#FFFFFF`
- **Text:** `#050505` (Label typography)
- **Padding:** 16px 32px
- **Hover:** Opacity 90%
- **Active (Press):** Scale 0.98

### Secondary Button
- **Background:** Transparent
- **Border:** 1px solid `#FFFFFF`
- **Text:** `#FFFFFF`
- **Hover:** Background `#FFFFFF` (10% opacity)

### Input Fields
- **Background:** Transparent
- **Border-bottom:** 2px solid `#3F3F46`
- **Text:** 24px (Large, imposing inputs)
- **Focus:** Border-bottom `#FFFFFF`

### Avatar
- **Shape:** Square (0px radius)
- **Sizes:** Small (32x32), Medium (64x64), Large (128x128)

## 7. Glassmorphism & Overlays
When UI must sit on top of user-uploaded media (e.g., text over an image):
- **Backdrop:** `rgba(5,5,5, 0.4)`
- **Filter:** `blur(16px)`
- **Text Color:** `#FFFFFF` with a subtle `0px 1px 4px rgba(0,0,0,0.5)` text-shadow for guaranteed contrast.

## 8. Implementation Notes (Tailwind)
These tokens map perfectly to a custom `tailwind.config.js`. We will define the custom colors, fonts, and disable the default rounding (`rounded-none` by default) to ensure consistency.

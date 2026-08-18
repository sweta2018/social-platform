# Motion Guidelines
**Project Code Name:** Project Aura
**Author:** Motion Design Agent

## 1. Motion Principles
- **Spatial Continuity:** Because we are using a gesture-based, 3-pane navigation system (Left, Center, Right), motion must strictly follow the user's swipe velocity. If the user swipes left, the new pane slides in from the right.
- **Physicality over Digital Magic:** Elements should have weight. Buttons depress, modals slide up heavily, and lists scroll with momentum. Avoid "magical" morphing or floating elements.
- **Micro-interactions for Feedback:** We have removed many visual buttons, so we rely on motion and haptics to confirm actions (e.g., a double-tap triggers a sharp scale-up and fade of a heart icon).

## 2. Motion Tokens (Easing & Duration)
We use CSS transitions and Framer Motion (for complex orchestrations).

### Durations
- `duration-fast`: 150ms (for micro-interactions, button presses, hovers).
- `duration-base`: 300ms (for standard sheet slides, menu expansions).
- `duration-slow`: 500ms (for page transitions, heavy structural shifts).

### Easing Curves
- `ease-snappy`: `cubic-bezier(0.2, 0.8, 0.2, 1)` (Fast out, slow in. Feels very responsive. Use for opening sheets and modals).
- `ease-smooth`: `cubic-bezier(0.4, 0, 0.2, 1)` (Standard material ease for general UI shifts).
- `ease-heavy`: `cubic-bezier(0.6, 0.05, 0.01, 0.99)` (Use for the main Left/Center/Right pane transitions to give them weight).

## 3. Transition Specifications
- **App Launch:** Fade from `#050505` to the main feed over `duration-slow`.
- **Navigation (Swiping between Hubs):** The panes slide horizontally, matching the user's finger. If triggered by a button tap, use `duration-base` with `ease-heavy`.
- **Opening Comments/Shares:** A bottom sheet slides up from `translateY(100%)` to `translateY(0)` using `ease-snappy`. The background feed scales down slightly (`scale(0.95)`) and darkens.

## 4. Micro-interactions
- **Button Press:** Scale down to `0.95` on `mousedown`/`touchstart`. Scale back to `1` on release.
- **Liking a piece:** A solid white heart scales up from 0 to 1.2, settles at 1.0, and fades out, accompanied by device haptic feedback.
- **Pull to Refresh:** The top of the feed pulls down elastically. A minimalist, crisp geometric shape (not a circular spinner) rotates based on the pull distance.

## 5. Loading Animations
- **Skeletons:** A subtle left-to-right shimmer `linear-gradient` over a `#121212` background block. Do not use standard spinning wheels.
- **Image Blur-Up:** Transition the CSS `filter: blur(20px)` to `blur(0px)` over `duration-base` when the high-res image is fully loaded.

## 6. Reduced-Motion Rules
Respect the user's OS `prefers-reduced-motion` setting:
- Disable all scaling (button presses, heart pop-ups).
- Replace all horizontal/vertical sliding transitions (pane changes, bottom sheets) with simple opactiy cross-fades over 150ms.
- Disable the parallax effect on the feed.

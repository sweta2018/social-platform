# Responsive Design Guidelines
**Project Code Name:** Project Aura
**Author:** Responsive Design Agent

## 1. Breakpoint System (Mobile-First)
We use a standard set of breakpoints, but we design for the smallest screens first.
- `sm`: 640px (Large Phones / Phablets)
- `md`: 768px (Tablets / iPads)
- `lg`: 1024px (Small Laptops)
- `xl`: 1280px (Desktops)
- `2xl`: 1536px (Large Monitors)

## 2. Touch Interaction Rules (Mobile & Tablet)
- **Primary Input:** Gestures (Swiping left/right to navigate hubs, swiping up/down to scroll feed).
- **Touch Targets:** Minimum 44x44px for all interactive elements (buttons, icons, text links) to ensure accessibility.
- **Hover States:** Disabled on touch devices. Rely on active/pressed states instead.

## 3. Component Behavior Across Breakpoints

### The Web-First Dashboard Architecture
- **Mobile (< 1024px):** The app acts as a standard mobile app with a full-width feed and a floating glassmorphic nav bar at the bottom.
- **Desktop (> 1024px):** The app transitions into a native Web Dashboard.
  - A fixed, glassmorphic Left Sidebar contains all primary navigation.
  - A fixed, glassmorphic Right Sidebar contains suggestions and profile context.
  - The Center Feed expands to 700px width, utilizing the screen real estate.
  - A dynamic, blurred background image fills the entire viewport, providing an immersive, premium web experience rather than a "mobile emulator" feel.

### The Feed
- **Mobile:** Images are 100vw (edge-to-edge). Maximum height is `85vh` to ensure some UI is always visible.
- **Tablet & Desktop:** Images are constrained by a max-width container (e.g., 600px). We never want a 16:9 photo stretched across a 27-inch monitor.

### Modals and Bottom Sheets
- **Mobile:** Use Bottom Sheets (sliding up from the bottom).
- **Desktop:** Convert Bottom Sheets into traditional centered Modals or side-panel overlays to utilize the larger screen real estate properly.

## 4. Typography Scaling
- **Mobile:** Display fonts are 40px, Body is 16px.
- **Desktop:** Display fonts scale up to 64px, Body remains 16px to ensure readability.

## 5. Responsive QA Checklist
- [ ] Are touch targets at least 44x44px on mobile?
- [ ] Does the horizontal swipe navigation break or trigger browser "back" actions? (Ensure `overscroll-behavior: none` is set).
- [ ] Do high-res images look crisp on Retina desktop displays without causing layout shifts?
- [ ] Are bottom sheets correctly converting to modals on the `md` breakpoint?

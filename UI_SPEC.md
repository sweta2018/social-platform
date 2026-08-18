# UI Specification
**Project Code Name:** Project Aura
**Author:** UI Design Agent

## 1. Visual Direction
The visual identity of Project Aura is **Premium Glassmorphism**. 
It prioritizes high-end aesthetics, soft blurred backgrounds, and deep, immersive blacks (dark mode by default). The interface perfectly mirrors a mobile app experience on desktop, unified by a central feed container.

## 2. Layout Principles
- **Web-First Desktop:** On desktop, the app embraces its web nature by utilizing a 3-column dashboard (Left Nav, Center Feed, Right Hub) layered over a gorgeous, dynamic background image.
- **Glassmorphism:** Heavy use of `backdrop-blur` and translucent surface colors (`rgba(255,255,255,0.05)`) for sidebars and navigation panels, allowing the atmospheric background to bleed through.
- **Soft Geometry:** We embrace soft rounded corners (`rounded-xl`, `rounded-full`) to create a refined aesthetic.

## 3. Page Compositions
### Main Feed
- **Desktop:** Wide feed cards (up to 700px) flanked by glassmorphic sidebars for navigation and discovery.
- **Mobile:** Full-width feed with a floating, glassmorphic pill-shaped navigation bar at the bottom.

### Profile (Right Hub)
- **Header:** Reverted to a high-end circular avatar. Typography remains clean and modern.
- **Grid:** Clean 3-column grid with slightly rounded corners on desktop.

## 4. Component Concepts
- **Buttons:** Fully rounded (`rounded-full`) pill shapes for a friendly, modern feel.
- **Bottom Sheets (Comments):** Instead of navigating to a new page, comments slide up from the bottom, blurring the content behind them to keep the user anchored in their context.

## 5. Interaction Concepts
- **Fluidity:** The UI shouldn't feel like a series of distinct pages, but rather one continuous space that the user pans across.
- **Tactility:** Buttons physically "depress" using CSS scale transforms (`scale-95` / `scale-110`).

## 6. Design Rationale
We are unifying the mobile and desktop experience. By presenting the app as a centered, glassmorphic container on desktop, we create a highly premium, focused environment that avoids the cluttered look of standard 3-column dashboard layouts.

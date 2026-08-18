# Project Aura

Welcome to **Project Aura**, a modern social media platform emphasizing high-end aesthetics, premium glassmorphism, and a unified mobile-to-desktop experience. 

## Project Status: Frontend MVP Complete

The core visual identity, UX architecture, and frontend React foundation have been successfully completed. The project is currently awaiting backend integration.

## Documentation (Single Source of Truth)

Before contributing to this project, you must read the following architectural documents:

1. **[Product Strategy](./PRODUCT_STRATEGY.md)**: Defines the MVP scope and core product values.
2. **[UX Specification](./UX_SPEC.md)**: Defines the gesture-based mobile navigation and unified desktop experience.
3. **[UI Specification](./UI_SPEC.md)**: Defines the "Premium Glassmorphism" visual direction, typography, and dark-mode aesthetic.
4. **[Responsive Guidelines](./RESPONSIVE_GUIDELINES.md)**: Rules for the centered feed container and fluid scaling.
5. **[Motion Guidelines](./MOTION_GUIDELINES.md)**: Easing curves and haptic micro-interactions.
6. **[Accessibility](./ACCESSIBILITY.md)**: WCAG contrast rules and screen-reader support.

## Frontend Architecture

The frontend application is located in the `/frontend` directory. 
It is built using:
- **Framework:** React + TypeScript via Vite.
- **Styling:** Tailwind CSS (configured for the custom Glassmorphism design system).
- **Icons:** Lucide React.
- **Routing:** React Router v6.
- **State Management:** Zustand & TanStack Query (prepared for backend integration).

To run the frontend:
```bash
cd frontend
npm install
npm run dev
```

## Backend Handover Requirements
For the backend engineering team taking over:
1. The `DUMMY_POSTS` in `Feed.tsx` must be replaced with API calls via TanStack Query.
2. Global user state (authentication, current user profile) should be integrated into a Zustand store in `src/store`.
3. Image uploads must support progressive blur-up (base64) placeholders as defined in the Asset Guidelines.

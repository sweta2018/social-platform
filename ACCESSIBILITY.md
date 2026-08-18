# Accessibility Guidelines
**Project Code Name:** Project Aura
**Author:** Accessibility Agent

## 1. Core Accessibility Philosophy
We will not sacrifice accessibility for the sake of aesthetics. However, we must find the most elegant balance. A dark-mode, high-contrast UI inherently solves many visibility issues, but our reliance on gestures and minimal UI requires careful screen reader and keyboard support.

## 2. Color Contrast
- **WCAG AA Compliance:** All text must meet a minimum contrast ratio of 4.5:1 against its background.
- Because our UI often overlays text on user-uploaded images (which have unpredictable colors), we MUST apply a subtle, dark gradient or backdrop blur (glassmorphism) behind all floating text elements to guarantee contrast.

## 3. Keyboard Navigation (Desktop/Tablet)
- Every interactive element (swipe zones, hidden buttons) must be reachable via the `Tab` key.
- **Focus States:** We will not use the default blue browser outline. Instead, our focus state is a crisp, 2px solid white border (`#FFFFFF`) with a 2px offset. It matches our brutalist aesthetic while being highly visible.

## 4. Screen Reader Behavior & ARIA
- **Semantic HTML:** Use `<nav>`, `<main>`, `<article>`, and `<aside>` to structure the 3-pane layout properly.
- **Icon Buttons:** Since we removed many text labels in favor of minimalist icons, every icon button MUST have an `aria-label` (e.g., `<button aria-label="Like this post">`).
- **Hidden UI:** Elements that are visually hidden until swiped must use `aria-hidden="true"` when off-screen to prevent screen readers from reading the entire app's DOM at once.

## 5. Media Requirements (Images & Video)
- **Alt Text:** During the upload flow, users must be subtly prompted (but not forced) to write alt text. 
- **Auto-Alt Text:** For the MVP, if alt text is missing, we will use the user's caption as the fallback `alt` attribute. In V2, we will use AI to auto-generate descriptive alt text.
- **Video:** Autoplay videos must be muted by default. There must be a clear, tappable icon to pause the video (to support users with motion sensitivity or cognitive overload).

## 6. Gesture Alternatives
- Because our navigation relies heavily on swiping (which can be difficult for users with motor impairments), we must provide hidden, tappable alternatives. 
- A small, unintrusive navigation menu can be exposed via an accessibility toggle in the profile settings, or by simply tabbing via keyboard.

## 7. Typography Requirements
- We do not lock font sizes. The app must respect the user's system-level text scaling settings (`rem` units must be used instead of `px` for font sizes).

## 8. Accessibility Testing Checklist
- [ ] Is contrast maintained when text overlays a pure white user-uploaded image?
- [ ] Can I navigate from the left pane to the right pane using only the `Tab` key?
- [ ] Does VoiceOver/TalkBack read the name of the creator and the caption when focused on a post?
- [ ] Are animations disabled when the OS is set to "reduce motion"?

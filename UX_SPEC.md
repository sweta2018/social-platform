# UX Specification
**Project Code Name:** Project Aura
**Author:** UX Architect Agent

## 1. Information Architecture
The platform features a flat architecture, reducing cognitive load.

### Core Flows
1. **Onboarding/Login:** An immersive, full-screen entry point. No navigation sidebars exist here. Prioritizes frictionless OAuth (Apple/Google) to reduce drop-off, presented in a floating glassmorphic card.
2. **The Feed (Home):** Infinite scroll of high-quality visual content.
3. **Gallery (Profile):** User's personal collection and identity space.

The platform is organized around three primary spaces, prioritizing gesture-based movement over tap-based navigation:
- **Left Space:** Camera / Content Creation (Quick capture & upload).
- **Center Space:** The Main Hub (Feed, Explore, Search).
- **Right Space:** The Social Hub (Direct Messages, Notifications, Personal Profile).

## 2. Sitemap
```text
[App Launch] 
 ├── Authentication
 │    ├── Sign Up (Email/Password)
 │    ├── Onboarding (Avatar, Bio, Pick Interests)
 │    └── Login
 └── Main App (Post-login)
      ├── Left: Creator Studio
      │    └── Post Composer (Image Select, Crop, Caption, Tags)
      ├── Center: The Feed (Home)
      │    ├── Following Feed (Immersive Cards)
      │    ├── Explore (Masonry Grid)
      │    └── Search Overlay (Users, Tags)
      └── Right: Social & Profile Hub
           ├── Direct Messages
           ├── Notifications
           └── User Profile
                ├── Profile Views (Grid vs Masonry selection)
                ├── Settings
                └── Edit Profile
```

## 3. Navigation Model
We are **eliminating the standard bottom tab bar**. 
Instead, we use a **Gesture-Driven Page Model** (similar to Snapchat's horizontal spatial navigation, but refined for premium aesthetics).
- **Home (Center):** The default landing state. Vertical swipe scrolls through the immersive feed. 
- **Swipe Right (Moves to Left Space):** Opens the Creator Studio / Camera.
- **Swipe Left (Moves to Right Space):** Opens the Social Hub (DMs, Notifications).
- **Floating Contextual Button (Bottom Right):** A single floating "Profile" pill that expands into the user's profile and settings.

## 4. Screen Inventory
1. **Auth Screens:** Splash, Sign Up, Login, Password Recovery.
2. **Onboarding:** Set Avatar, Set Bio, Select Interests, Follow Suggestions.
3. **Core:** Main Feed (Immersive), Explore (Masonry), Search (Overlay).
4. **Creator Studio:** Image Selection, Edit/Crop, Caption/Publish.
5. **Social:** Notifications Dropdown, Direct Messages Inbox, Chat Thread.
6. **Profile:** My Profile, Other User Profile, Edit Profile, Settings Menu.

## 5. User Journeys
**A. The "Morning Catch-up" (Returning User)**
1. Opens app → lands directly on the immersive Following Feed.
2. Swipes up to consume 5-10 posts.
3. Double-taps (or long-presses) to like a post.
4. Swipes left into the Social Hub to check 2 new notifications.
5. Swipes right (back to Center) and closes the app.

**B. The "Creative Share" (Creator)**
1. Opens app → lands on Feed.
2. Swipes right to enter Creator Studio.
3. Selects image from gallery, writes caption.
4. Taps "Publish".
5. Screen transitions back to Feed with an upload progress bar at the top.

## 6. User Flows
### Creating a Post
`Feed` → (Swipe Right) → `Gallery View` → `Select Image` → `Add Caption/Tags` → `Tap Publish` → `Return to Feed (Upload Indicator)`

### Viewing Content & Commenting
`Feed` → (Scroll to Post) → (Tap Comment Icon) → `Bottom Sheet slides up with Comments` → `Type Comment` → `Tap Send` → (Swipe down to dismiss sheet)

### Discovering & Following
`Feed` → (Tap 'Explore' toggle at top) → `Masonry Explore Grid` → (Tap a photo) → `Immersive Post View` → (Tap Username) → `User Profile` → `Tap Follow`.

## 7. Screen Responsibilities
- **Main Feed:** Zero UI distraction. Displays high-quality imagery edge-to-edge. Meta-data (username, caption, likes) overlays softly at the bottom and fades out when scrolling.
- **Creator Studio:** Strictly focused on the media. No social distractions here.
- **User Profile:** Acts as a portfolio. The grid can be toggled by the viewer (or set by the creator) between Standard Grid, Large Cards, or Masonry.

## 8. Interaction Rules
- **Scroll Direction:** Vertical for content consumption. Horizontal for major space navigation.
- **Micro-interactions:** 
  - **Like:** Long-press on an image triggers haptic feedback and a small floating heart animation.
  - **Save:** Swipe up on the image itself (a quick flick) to send it to the "Saved" collection.
- **Sheet Overlays:** Comments and Share menus should always be bottom sheets that slide up over the content, rather than pushing to entirely new screens.

## 9. Edge Cases
- **Loss of Network during Upload:** The app caches the post and displays a "Pending" state in the Social Hub. It auto-retries when connection is restored.
- **Deleted Content:** If a user navigates to a shared link of a deleted post, display a beautiful, on-brand "Content Unavailable" screen rather than a raw 404.

## 10. Empty States
- **New User Feed:** "Your feed is a blank canvas. Let's find some inspiration." (Button: Go to Explore).
- **Empty Notifications:** "Quiet day today." (Minimalist illustration).
- **Empty Profile:** "Your gallery is waiting."

## 11. Loading States
- **Avoid Spinners:** Use elegant, pulsing skeleton screens that match the exact layout of the content that is loading.
- **Image Loading:** Use progressive image loading (blur-up technique) using a tiny base64 placeholder until the high-res image resolves.

## 12. Error States
- **Network Error:** A subtle toast notification at the top: "Waiting for connection..." (Not a disruptive modal).
- **Form Error (Auth):** Inline red text with a gentle horizontal shake animation on the input field.

## 13. UX Recommendations for UI Design Agent
- **Embrace the Void:** Do not be afraid of empty space. The lack of UI is a feature.
- **Typography as Interface:** Because we are removing the bottom tab bar and heavy buttons, use bold typography to signal interactive elements (e.g., a large "EXPLORE" text header that is tappable).
- **Overlay Opacity:** Ensure that text overlays on images have a subtle gradient or blur behind them to guarantee accessibility and readability regardless of the photo's colors.

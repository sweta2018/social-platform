# Asset Guidelines
**Project Code Name:** Project Aura
**Author:** Visual/Asset Agent

## 1. Visual Art Direction
The art direction for Project Aura is **Minimalist, High-Fidelity, and Content-Forward**. We do not rely on illustrative mascots, heavy gradients, or 3D vector art. The platform's visual weight comes entirely from photography and typography.

## 2. Photography Guidelines (For Marketing & Placeholders)
- **Style:** Editorial, candid, high contrast, often utilizing dramatic lighting (chiaroscuro). Film photography aesthetics are highly encouraged.
- **Subject Matter:** Architecture, abstract textures, fashion, mood-focused landscapes, and candid portraits.
- **Color:** Deep shadows, slightly desaturated highlights. No highly saturated, generic stock photos (e.g., people pointing at a whiteboard, fake smiling groups).

## 3. Illustration & Iconography Guidelines
- **Illustrations:** None. We avoid vector illustrations entirely to maintain the high-end photographic feel. If an empty state requires a visual, we use a beautiful, abstract texture or a very minimalist geometric shape.
- **Iconography:** Custom, solid (filled), sharp-edged icons. Avoid rounded, thin-line (stroke) icons. Icons should feel heavy and substantial, matching the brutalist UI.
  - Examples: A solid heart (no outline), a stark sharp-edged bookmark flag, a heavy '+' sign.

## 4. Image Ratio System
To respect creator intent, we move away from forced 1:1 crops.
- **Feed (Immersive):** Content expands to fill the available space while maintaining aspect ratio (up to a max-height of `85vh`). Black space fills the remainder.
- **Explore (Masonry):** Uncropped original aspect ratios.
- **Profile Grid (Option 1 - Standard):** 1:1 squares (for users who want a traditional look).
- **Profile Grid (Option 2 - Cards):** 3:4 or 4:5 vertical portrait crops.

## 5. Asset Inventory & Naming Convention
All local assets must be strictly organized in `/src/assets/`.
- **Icons:** `/icons/{category}-{name}-{state}.svg` (e.g., `action-heart-filled.svg`)
- **Placeholders:** `/placeholders/{theme}-{number}.jpg` (e.g., `texture-01.jpg`)
- **Branding:** `/brand/logo-{variant}.svg`

## 6. Placeholder Strategy
When an image is loading or missing:
- **Base64 Blur:** Use a 10x10 pixel base64 string of the image, scaled up and blurred, acting as the placeholder until the high-res image resolves.
- **Fallback:** If no blur data is available, use a solid `#121212` background block. Never use a "broken image" icon.

## 7. Responsive Asset Strategy
- Use `<picture>` tags or `srcset` to serve appropriately sized WebP or AVIF images based on device width.
- Serve a low-res (480px width) image for the masonry grid, but fetch a high-res (1080px+ width) image when the user taps to view the immersive full-screen card.

## 8. AI-Generated Asset Requirements
If AI is used to generate placeholder textures for the platform:
- Prompts must include: "photorealistic, macro photography, dark, moody, abstract texture, high contrast, no people, no text."
- Output must be heavily downscaled and compressed to act as subtle background elements, never competing with user content.

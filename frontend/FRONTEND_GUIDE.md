# Impact Academy — "Impact Air" Frontend Architecture

## 1. Visual Language & Philosophy
The **Impact Air** design system represents a radical shift from the high-energy, high-contrast "Neon Dark" aesthetic to a sophisticated **Apple-Minimalist** "Lifestyle" platform. This transformation is driven by the reality of our user base: **Coaches** marking attendance on sunny fields and **Parents** checking updates during busy commutes.

### Core Principles
- **Clarity Over Clutter**: Every element must earn its place. We use large whitespace (SF Off-White `#F5F5F7`) to reduce cognitive load.
- **Physicality via Depth**: We've removed harsh borders (`1px solid`) in favor of **Soft Shadows** (`rgba(0,0,0,0.05)`). This creates a "layered" effect where cards appear to be physical "platters" resting on a canvas.
- **Tactile Feedback**: Since the app is 90% mobile, every interaction must feel "haptic." We implement **Scale Toggles** (0.98x on press) and **Spring Transitions** using Framer Motion to mimic the fluidity of native iOS/iPadOS applications.

---

## 2. Technical Stack
- **Next.js 15 (App Router)**: Utilizing Server Components for initial load and Client Components for interactive "Air" states.
- **Tailwind CSS 4**: Leveraging the new zero-config engine. Custom tokens are defined via the `@theme inline` directive in `globals.css`.
- **Framer Motion**: The engine for our "Native Feel." Used for layout transitions, layout-modeId animations (Bottom Nav), and gestural interactions in attendance marking.
- **Lucide React**: Thin-stroke (2.0-2.5px) icons chosen for their elegance and perfect alignment with minimalist typography.

---

## 3. Design Tokens (Implementation)

### Colors
Instead of a single "Dark" mode, we use **Soft Contrast**:
- **Canvas**: `#F5F5F7` (Base page background)
- **Platter**: `#FFFFFF` (Card background)
- **Accent**: `#0071E3` (San Francisco Blue)
- **Status Green**: `#34C759` (Apple Success)
- **Status Red**: `#FF3B30` (Apple Danger)

### Geometry
- **Squircle Radii**: We use a `20px` to `28px` corner radius. This "softer" corner is mathematically more pleasing to the eye and matches the physical curvature of modern mobile hardware.

---

## 4. Layout Architecture: The "Mobile Shell"
The `MobileLayout` component is the cornerstone of the user experience. It adopts a **Safe-Area First** approach.

### Feature: Translucent Navigation
The Bottom Navigation Bar uses `backdrop-filter: blur(20px) saturate(180%)`. This allows the content to scroll *behind* the navigation bar, maintaining a sense of depth and spatial awareness. The Navigation bar height is fixed at `20px` (plus safe area) to ensure the thumb reach is optimal for single-handed use.

### Feature: Haptic Navigation
Using Framer Motion's `layoutId`, the active indicator (a soft blue bar) doesn't just "jump" between icons. It "slides" across the bar, creating a continuous thread in the user's mental model.

---

## 5. Parent Portal: The "Concierge" Experience
The Parent Dashboard is designed to be **Reassuring**.

### The Soft Status Bar
Upon entry, the parent is met with a "Soft Status Bar." This isn't just a notification; it's a mood-setter.
- **Present**: Soft Green. "Rohan is in class."
- **Absent/Expired**: Soft Orange. "Action Required."

### Payments: The "Apple Pay" Aesthetic
We've replaced the traditional payment "Table" with a **Black-Out Membership Card**. It uses a dark contrast compared to the white canvas, immediately drawing the eye's focus. The "Renew" button is a full-width high-contrast action, mirroring the simplicity of an Apple Wallet transaction.

---

## 6. Coach Portal: The "Field" Interaction
The Coach attendance flow is optimized for **One-Handed, High-Speed** actions.

### The "Identity Card" Pattern
We have moved away from dense tables. Every student is represented by an "Air Card."
- **Present (Success State)**: White background, green check, soft shadow.
- **Absent (Danger State)**: Soft red tint, X mark, recessed appearance.
This visual distinction allows a coach to "scan" a list in milliseconds rather than reading text.

### The Floating Action Bar
Attendance is a high-stakes action. To prevent accidental misses or data loss, we've implemented a **Floating Summary Bar**. It remains fixed above the navigation bar, showing a "Roll Call" count (`18 / 20 Present`). The "Complete" button is large and centered, ensuring it's the easiest target for the thumb.

---

## 7. Performance & Accessibility
- **Zero Layout Shift (CLS)**: By defining explicit heights for card skeletons and utilizing `AnimatePresence` for exit animations, we ensure the UI never "jumps."
- **WCAG 2.1 Compliance**: Despite the light theme, we maintain a `4.5:1` contrast ratio for all primary text and navigation elements.
- **Safe-Area Insets**: We explicitly use CSS `env(safe-area-inset-*)` variables. This ensures the app looks native on iPhones with notches and Android devices with bottom navigation pill handles.

---

## 8. Maintainability
The codebase is modularized:
- `/components/ui`: Primitive "Air" atoms (Buttons, Cards).
- `/components/layout`: The Shell and Navigation.
- `/app/(dashboard)/*`: Feature-specific logic using the above primitives.

This architecture ensures that the **Impact Air** system can evolve into a global design theme across the entire application with minimal friction.

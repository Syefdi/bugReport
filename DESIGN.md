---
name: Bug Report Management Tool
description: Premium Apple-inspired bug tracking with glassmorphism and dual theme refinement
colors:
  deep-ink: "#1a1a1a"
  pure-canvas: "#f0f0f0"
  bg-primary-light: "#ffffff"
  bg-secondary-light: "#f5f5f5"
  bg-tertiary-light: "#fafafa"
  bg-primary-dark: "#141414"
  bg-secondary-dark: "#1a1a1a"
  bg-tertiary-dark: "#0a0a0a"
  text-primary-light: "#111111"
  text-secondary-light: "#666666"
  text-tertiary-light: "#999999"
  text-primary-dark: "#f0f0f0"
  text-secondary-dark: "#a0a0a0"
  text-tertiary-dark: "#666666"
  border-primary-light: "#e5e5e5"
  border-secondary-light: "#d0d0d0"
  border-primary-dark: "#2a2a2a"
  border-secondary-dark: "#333333"
  glass-light: "rgba(255, 255, 255, 0.6)"
  glass-dark: "rgba(255, 255, 255, 0.05)"
  error: "#dc2626"
  success: "#059669"
typography:
  body:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Inter', 'Segoe UI', system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.6
  heading:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Inter', 'Segoe UI', system-ui, sans-serif"
    fontSize: "28px"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  title:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Inter', 'Segoe UI', system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 600
    lineHeight: 1.4
  label:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Inter', 'Segoe UI', system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.05em"
rounded:
  sm: "4px"
  md: "6px"
  lg: "8px"
  xl: "12px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "20px"
  xxl: "24px"
components:
  button-primary:
    backgroundColor: "{colors.deep-ink}"
    textColor: "{colors.pure-canvas}"
    rounded: "{rounded.md}"
    padding: "8px 16px"
  button-primary-hover:
    backgroundColor: "#000000"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.text-primary-light}"
    rounded: "{rounded.md}"
    padding: "8px 16px"
  input:
    backgroundColor: "{colors.bg-primary-light}"
    textColor: "{colors.text-primary-light}"
    rounded: "{rounded.md}"
    padding: "10px 14px"
  card:
    backgroundColor: "{colors.glass-light}"
    rounded: "{rounded.lg}"
    padding: "20px"
---

# Design System: Bug Report Management Tool

## 1. Overview

**Creative North Star: "The Glass Workshop"**

Transparency and intentional layering define every surface. Each element reveals depth through blur and translucency, not through heavy borders or shadows. This mirrors Apple's design language where frosted glass and layered clarity create a sense of hierarchy without visual noise.

Every interaction is considered. Hover states, transitions, and micro-animations feel smooth and purposeful, never accidental. The system breathes with 150-300ms transitions that respect the user's attention without demanding it. Both light and dark themes are first-class experiences, not inversions of each other. Each uses tinted neutrals, proper glassmorphism, and thoughtful contrast that feels premium at any hour.

This is a portfolio showcase piece. Every pixel demonstrates craft. Empty states, loading states, error states, and edge cases all receive the same attention as the happy path. The system enforces quality through restraint: generous whitespace, monochrome base with minimal accent usage, and hierarchy built through scale and weight, not color decoration.

**Rejects explicitly:** Jira's complexity and information density. Generic Bootstrap templates with predictable patterns. Bright, colorful SaaS dashboards with rainbow status badges. Material Design's heavy elevation shadows. Any AI-generated aesthetic tells (cream backgrounds, numbered section markers, decorative gradients, side-stripe borders).

**Key Characteristics:**
- Glassmorphism as structural principle, not decoration
- Monochrome restraint with Deep Ink accent used on fewer than 10% of interactive elements
- SF Pro-inspired system typography with tight letter-spacing on headings
- Floating refinement: depth through blur and transparency, never heavy shadows
- Both themes feel equally premium with tinted neutrals and proper contrast
- Every state transition animated with exponential ease-out curves
- Mobile-first responsive behavior with thoughtful touch target sizing

## 2. Colors: The Monochrome Glass Palette

A restrained monochrome system with dual-theme sophistication. Color is information architecture, not decoration. The primary accent (Deep Ink in light mode, Pure Canvas in dark mode) appears sparingly, making each usage intentional and meaningful.

### Primary
- **Deep Ink** (#1a1a1a): The primary accent in light mode. Used on primary buttons, focus states, and key interactive elements. Appears on fewer than 10% of any screen, making each usage count. In dark mode this role inverts to Pure Canvas.
- **Pure Canvas** (#f0f0f0): The primary accent in dark mode, the inverse of Deep Ink. Creates the same intentional contrast against dark surfaces.

### Neutral (Light Theme)
- **White** (#ffffff): Primary background for cards, inputs, and elevated surfaces with glassmorphism overlay
- **Soft Gray** (#f5f5f5): Secondary background for navbar, table headers, subtle differentiation
- **Paper** (#fafafa): Tertiary background, the body canvas that sits behind all surfaces
- **Near Black** (#111111): Primary text, headings, high-emphasis content
- **Mid Gray** (#666666): Secondary text, labels, supporting information
- **Pale Gray** (#999999): Tertiary text, placeholders, de-emphasized content
- **Whisper** (#e5e5e5): Primary borders, dividers, subtle separation
- **Soft Divider** (#d0d0d0): Secondary borders for inputs on hover, interactive element strokes

### Neutral (Dark Theme)
- **Deep Canvas** (#141414): Primary background with slight warmth, the elevated surface base
- **Charcoal** (#1a1a1a): Secondary background, matches light mode's Deep Ink creating theme continuity
- **True Black** (#0a0a0a): Tertiary background, the deepest layer for maximum contrast
- **Bright** (#f0f0f0): Primary text in dark mode, matches Pure Canvas
- **Steel** (#a0a0a0): Secondary text, de-emphasized but still readable
- **Graphite** (#666666): Tertiary text, lowest emphasis
- **Subtle Line** (#2a2a2a): Primary borders, barely visible but structurally important
- **Edge** (#333333): Secondary borders for hover states and interactive elements

### Glass Overlays
- **Glass Light** (rgba(255, 255, 255, 0.6)): Translucent white overlay for cards and surfaces in light mode, allows background to show through
- **Glass Dark** (rgba(255, 255, 255, 0.05)): Translucent white tint for dark mode surfaces, creates subtle luminosity

### Semantic
- **Error Red** (#dc2626): Destructive actions, error states, validation failures
- **Success Green** (#059669): Confirmations, success toasts, positive status

### Named Rules

**The One Voice Rule.** The primary accent (Deep Ink / Pure Canvas) is used on fewer than 10% of any given screen. Its rarity is the point. Buttons that don't need emphasis stay secondary or outlined. This creates a clear visual hierarchy where the primary action is never in doubt.

**The Tinted Neutrals Rule.** Both themes use neutrals with subtle warmth. Light mode's grays lean slightly warm (not cool blue-grays). Dark mode's blacks have minute chroma toward the accent's hue. This prevents the sterile, lifeless feel of pure achromatic scales.

**The Inversion Continuity Rule.** Deep Ink in light mode becomes the secondary background in dark mode (#1a1a1a). Pure Canvas in dark mode becomes the secondary background in light mode (#f5f5f5). This creates visual rhythm across theme switches, where familiar tones appear in different roles.

## 3. Typography

**Display Font:** SF Pro Display / -apple-system (with BlinkMacSystemFont, Inter fallbacks)
**Body Font:** SF Pro Text / -apple-system (with BlinkMacSystemFont, Inter, Segoe UI, system-ui fallbacks)

**Character:** Precise and refined. The native system font stack ensures the interface feels first-party on every platform. Tight letter-spacing on headings (-0.02em) creates modern density without cramping. Uppercase labels with wider tracking (0.05em) provide structure. Every weight and size choice serves hierarchy, never decoration.

### Hierarchy
- **Heading** (600 weight, 28px, 1.2 line-height, -0.02em tracking): Page titles, major section headers. Used sparingly. Maximum one per view.
- **Title** (600 weight, 18-22px, 1.4 line-height): Section titles, card headers, dialog titles. The most common heading in the interface.
- **Body** (400 weight, 14px, 1.6 line-height): All paragraph text, descriptions, form helper text. Comfortable reading at any length. Line length capped implicitly through container max-width (1200px).
- **Label** (500 weight, 13px, 1.4 line-height, 0.05em tracking, uppercase): Form labels, table headers, stat card labels. The only uppercase text in the system. Wide tracking ensures legibility at small sizes.
- **Caption** (400 weight, 12-13px, 1.4 line-height): Metadata, timestamps, file sizes, supporting details. Never exceeds two lines.

### Named Rules

**The One Uppercase Rule.** Only labels use uppercase. Buttons, navigation, headings: all sentence case. Uppercase is structure, not emphasis. Overuse creates visual shouting.

**The System Font Doctrine.** No custom web fonts. The native system stack ensures instant rendering, optimal hinting, and platform consistency. On macOS it's SF Pro. On Windows it's Segoe UI. Both are designed for UI density and long-form reading.

## 4. Elevation: Floating Refinement

This system uses glassmorphism and subtle shadows to create depth, not heavy Material Design elevation. Surfaces feel suspended and intentional. Depth comes from backdrop-filter blur (12px) and translucent backgrounds, never from aggressive drop shadows.

Shadows exist only for hover states and modals, where they signal interactivity or focus. At rest, surfaces are flat with 1px borders. The glass effect itself provides the layering through transparency and blur.

### Shadow Vocabulary
- **Hover Lift** (`0 4px 12px var(--hover-lift-shadow)`): Applied on hover to cards, stat cards, and table rows. Subtle darkening that responds to interaction. Shadow opacity is rgba(0,0,0,0.12) in light mode, rgba(0,0,0,0.5) in dark mode.
- **Modal Depth** (`0 20px 25px -5px rgba(0,0,0,0.3)`): Used on modals, dialogs, and image viewer. Separates the modal from the page beneath. The negative spread keeps edges soft.
- **Glass Shadow** (`0 4px 12px var(--glass-shadow)`): Appears as focus ring glow on inputs. Tied to glass overlay color for theme consistency. Subtle enough to guide, not dominate.

### Glassmorphism Application
- **Backdrop Filter:** 12px blur on all glass surfaces (cards, navbar, sections)
- **Translucent Backgrounds:** rgba(255,255,255,0.6) in light mode, rgba(255,255,255,0.05) in dark mode
- **Border Overlay:** 1px border with rgba(0,0,0,0.08) in light mode, rgba(255,255,255,0.08) in dark mode creates edge definition without harshness

### Named Rules

**The Flat-By-Default Rule.** Surfaces are flat at rest. Shadows appear only as a response to state (hover, focus, modal). A resting interface has almost no shadows visible, creating calm.

**The Blur-As-Depth Rule.** Depth perception comes from layered blur and transparency, not z-axis simulation through shadows. The frosted glass effect is structural, not decorative.

## 5. Components

Every component balances restraint with responsiveness. Interactions feel immediate (150-300ms transitions) but never frantic. Touch targets meet WCAG's 44x44px minimum on mobile through expanded padding and hit areas.

### Buttons
- **Shape:** Gently rounded corners (6px radius)
- **Primary:** Deep Ink background, Pure Canvas text, 8px vertical / 16px horizontal padding. On hover: shifts to pure black (#000000) and translates up 1px. Transition: 150ms ease on all properties.
- **Secondary:** Transparent background, 1px border with border-secondary color, inherits text color. On hover: fills with Deep Ink background, Pure Canvas text, accent border. Full transformation in 150ms.
- **Outlined:** Lighter variant of secondary with thinner visual weight. Transparent background, 1px border-primary, secondary text. On hover: subtle background fill (hover-bg), text darkens, border darkens.
- **Text:** No border, no background. Secondary text color. On hover: primary text color and hover-bg fill. Used for "Clear Filters" and low-emphasis actions.
- **Icon:** 32x32px square (40x40px on mobile), 6px radius, 1px border. Accepts SVG icons. Specific colors for view (neutral), edit (blue #0ea5e9), delete (red #dc2626) that fill the background on hover.
- **Disabled State:** 50% opacity, no hover effects, cursor: not-allowed.

### Inputs & Forms
- **Style:** 1px border (border-secondary), 6px radius, 10px vertical / 14px horizontal padding. Background is bg-primary (solid, not glass).
- **Focus:** Border color changes to Deep Ink, 3px glow using glass-shadow. Transition: 150ms ease on border-color and box-shadow. No outline.
- **Hover:** Border color shifts to Deep Ink without the glow. Prepares the user for focus.
- **Placeholder:** Tertiary text color (#999 / #666). Never secondary or primary. Must meet 4.5:1 contrast for accessibility.
- **Select Dropdowns:** Styled identically to text inputs. Native dropdown arrow preserved for platform consistency.
- **Textareas:** Vertical resize only. Same padding, borders, and focus treatment as inputs. Font-family inherits body stack.

### Cards & Containers
- **Corner Style:** 8px radius for standard cards, 12px for larger modals and landing card
- **Background:** Glassmorphism overlay (glass-bg variable with 0.6 alpha light, 0.05 alpha dark)
- **Backdrop Filter:** 12px blur, -webkit-backdrop-filter for Safari compatibility
- **Border:** 1px solid glass-border (rgba with 0.08 alpha)
- **Internal Padding:** 20-24px standard, 32-48px for hero cards (landing, modals)
- **Hover (on stat cards):** Lifts 2px with hover-lift-shadow, 150ms ease transition

### Tables
- **Header:** Secondary background (bg-secondary), 1px border-bottom, uppercase label typography (13px, 500 weight, 0.05em tracking)
- **Rows:** 16px vertical padding, 1px top border (border-tertiary). On hover: background shifts to hover-row-bg, 150ms transition.
- **Sorting:** Column headers are clickable with pointer cursor. Sort indicators (↕) inline with header text.
- **Responsive Behavior:** On mobile (<480px), table headers hide and rows become stacked cards with data-label attribute prefixes.

### Chips & Badges
- **Style:** 4px vertical / 10-12px horizontal padding, 12px pill radius
- **Default:** Secondary background, 1px border-primary, primary text. Small size (12px font).
- **Mode Badge:** Used in navbar to show Tester/Developer mode. Slightly larger padding (4px/12px).

### Modals & Dialogs
- **Overlay:** rgba(0,0,0,0.6) with 4px backdrop-blur. Fades in over 200ms.
- **Modal Surface:** Glassmorphism with 12px radius, max-width 440-500px, padding 24-48px. Slides up with scale animation over 250ms (starts at 0.95 scale, 20px translateY).
- **Header:** 24px padding top/sides, 16px bottom, 1px border-bottom (border-tertiary)
- **Actions:** Flex row, right-aligned, 12px gap, 100px min-width on buttons
- **Confirmation Dialogs:** Dedicated styling with structured header/body/actions. Danger actions use btn-danger (red #dc2626).

### Toast Notifications
- **Position:** Fixed top-right (80px from top, 24px from right) to avoid navbar overlap
- **Style:** Solid background (not glass), 12px padding vertical / 20px horizontal, 8px radius, 14px font size
- **Variants:** Default (Deep Ink background), Error (red #dc2626), Success (green #059669). All with white text.
- **Animation:** Slides in from right (translateX 100% to 0) over 150ms ease
- **z-index:** 100 (below modals at 1000, above sticky navbar at 50)

### Navigation
- **Navbar:** Sticky position, 64px height, backdrop-filter blur(12px), 1px bottom border
- **Background:** bg-primary with glassmorphism (allows page content to show through on scroll)
- **Title:** 18px, 600 weight, primary text. Hover reduces opacity to 0.7.
- **Theme Toggle:** 36px circle button (40px on mobile), border-primary, transparent background. On hover: hover-bg fill, border darkens, scales to 1.05. Contains inline SVG sun/moon icon.
- **Responsive:** On mobile, user name hides, mode badge hides below 480px, buttons stack with reduced gap.

### File Upload
- **Drop Zone:** 2px dashed border-primary, 8px radius, 32px padding, bg-tertiary background. On hover or dragover: border becomes solid and shifts to accent color, background to hover-bg.
- **File Previews:** Grid layout (repeat(auto-fill, minmax(120px, 1fr))), 12px gap. Each preview is a bordered card with 8px radius, 8px padding.
- **Image Thumbnails:** 100px square, object-fit cover, 4px radius
- **Remove Button:** 24px circle, positioned absolute top-right, red background (rgba(220,38,38,0.9)). On hover: solid red, scales to 1.1.

## 6. Do's and Don'ts

These are non-negotiable constraints that preserve the system's integrity and prevent regression toward generic patterns.

### Do:

- **Do** use Deep Ink / Pure Canvas sparingly. Primary buttons, key CTAs, and critical focus states only. If a button can be secondary, make it secondary.
- **Do** apply backdrop-filter: blur(12px) to every glassmorphism surface. Include -webkit-backdrop-filter for Safari. The blur is what makes it glass.
- **Do** animate every state change with 150-300ms transitions. Use ease or ease-out curves. Reduced-motion users get instant or crossfade transitions.
- **Do** use system font stack (-apple-system, BlinkMacSystemFont). Custom fonts break instant rendering and platform consistency.
- **Do** test both themes with equal rigor. Dark mode is not an afterthought. Both must meet WCAG AA contrast requirements (4.5:1 body text, 3:1 large text).
- **Do** make touch targets at least 44x44px on mobile, even if the visual button is smaller. Use padding or pseudo-elements to expand hit areas.
- **Do** use sentence case on all buttons and navigation. Only form labels and table headers are uppercase.
- **Do** design every state: empty, loading, error, success, disabled. If it can fail, it needs an error state.

### Don't:

- **Don't** use side-stripe borders (colored border-left or border-right > 1px) as visual accents. This is a Bootstrap/Tailwind cliché that reads as generic. Use full borders, background tints, or nothing.
- **Don't** use gradient text (background-clip: text with gradients). It's decorative noise that doesn't improve hierarchy.
- **Don't** apply glassmorphism decoratively to every surface. Cards and sections that need depth get glass; inline content, buttons, and badges stay solid.
- **Don't** use heavy shadows. The maximum shadow in this system is `0 20px 25px -5px` on modals. If you're reaching for `0 10px 40px` or larger, you're wrong.
- **Don't** make the accent color the default for everything. Deep Ink appears on fewer than 10% of a screen. Excessive accent usage creates visual chaos and destroys hierarchy.
- **Don't** use rainbow status badges (green "open", yellow "in progress", red "closed"). The system is monochrome. Status is communicated through text and subtle tonal shifts, not color coding.
- **Don't** default to cards for every layout. Nested cards are always wrong. Cards are for elevated, distinct content modules, not layout primitives.
- **Don't** use numbered section markers (01, 02, 03) above headings as default scaffolding. This is AI-generated landing page grammar that feels templated.
- **Don't** use cream, sand, or warm tinted backgrounds (#faf7f2, etc.). The body background is near-white (#fafafa) with minimal chroma. "Warm and inviting" is not achieved through beige.
- **Don't** apply letter-spacing tighter than -0.04em on any text. Below that threshold, letterforms start touching and readability collapses.
- **Don't** ship interface text with contrast below WCAG AA. Run every text color against its background through a contrast checker. 4.5:1 minimum for body text, 3:1 for large headings.
- **Don't** reference this as "Apple-inspired" to end users. The interface should feel like it belongs in the Apple ecosystem without announcing its inspiration. If it needs to be explained, it's not convincing.

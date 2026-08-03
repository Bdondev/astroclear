---
name: Clear
description: Practical digital systems for businesses that need better websites and intelligent workflows.
colors:
  primary: "#88B0D3"
  primary-deep: "#1A1A1A"
  neutral-bg: "#FFFFFF"
  neutral-surface: "#F7F7F7"
  neutral-ink: "#252525"
  neutral-muted: "#8E8E8E"
  neutral-border: "#EBEBEB"
typography:
  display:
    fontFamily: "Geist Variable, Arial, sans-serif"
    fontSize: "clamp(2.75rem, 7vw, 5.25rem)"
    fontWeight: 500
    lineHeight: 1.05
    letterSpacing: "-0.05em"
  headline:
    fontFamily: "Geist Variable, Arial, sans-serif"
    fontSize: "clamp(2.25rem, 5vw, 3.75rem)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.04em"
  title:
    fontFamily: "Geist Variable, Arial, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Geist Variable, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Geist Variable, Arial, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "0.01em"
rounded:
  sm: "6px"
  md: "8px"
  lg: "10px"
  xl: "14px"
  2xl: "18px"
  full: "9999px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  2xl: "48px"
components:
  button-primary:
    backgroundColor: "{colors.primary-deep}"
    textColor: "{colors.neutral-bg}"
    rounded: "{rounded.full}"
    padding: "0 32px"
    height: "56px"
  button-primary-hover:
    backgroundColor: "#000000"
    textColor: "{colors.neutral-bg}"
    rounded: "{rounded.full}"
  card-soft:
    backgroundColor: "{colors.neutral-surface}"
    textColor: "{colors.neutral-ink}"
    rounded: "{rounded.xl}"
    padding: "32px"
  input:
    backgroundColor: "{colors.neutral-bg}"
    textColor: "{colors.neutral-ink}"
    rounded: "{rounded.md}"
    padding: "0 16px"
    height: "48px"
---

# Design System: Clear

## 1. Overview

**Creative North Star: "The Clear Handoff"**

Clear is a capable, practical agency brand. Its visual system should make ambitious technical work feel understandable and dependable. The experience moves from a calm, spacious surface into concrete service detail, showing the relationship between the public website and the systems operating behind it.

The design uses Geist Variable, generous white space, cool neutral surfaces, and one quiet blue accent. The voice is direct and useful. It rejects generic AI-agency aesthetics, vague innovation claims, overcomplicated technical jargon, and template-like SaaS dashboards.

**Key Characteristics:**
- Calm, high-clarity layouts with left-aligned content.
- One soft blue accent against neutral surfaces.
- Rounded controls and containers with restrained elevation.
- Copy that leads with business outcomes before implementation vocabulary.
- Motion used for feedback and hierarchy, with reduced-motion support.

## 2. Colors

The palette is neutral-first with a single softened blue accent that signals capability without turning the page into a technology cliché.

### Primary
- **Clear blue** (#88B0D3): Hero surfaces and major visual anchors. Use as a block of color, not as a glow or gradient.

### Secondary
- **Deep ink** (#1A1A1A): Primary buttons, dark service panels, and high-contrast calls to action.

### Neutral
- **Open white** (#FFFFFF): Main page background and primary form surfaces.
- **Soft surface** (#F7F7F7): Quiet card backgrounds, muted sections, and grouped content.
- **Working ink** (#252525): Main text and headings.
- **Muted graphite** (#8E8E8E): Supporting copy and low-priority labels. Never use for essential text without checking contrast.
- **Hairline gray** (#EBEBEB): Dividers, field borders, and quiet structural edges.

### Named Rules

**The One Accent Rule.** Clear blue is the only chromatic accent. Do not introduce purple, neon green, or a second CTA color.

**The Outcome First Rule.** Color supports the business message. It never becomes a decorative technology signal.

## 3. Typography

**Display Font:** Geist Variable (with Arial, sans-serif fallback)
**Body Font:** Geist Variable (with Arial, sans-serif fallback)
**Label/Mono Font:** None. Use Geist Variable with weight and tracking for labels.

**Character:** Geist Variable gives Clear a precise but approachable voice. Weight and scale create hierarchy within one family, keeping the work capable without becoming institutional.

### Hierarchy
- **Display** (500, `clamp(2.75rem, 7vw, 5.25rem)`, 1.05): Hero statements and the primary promise.
- **Headline** (600, `clamp(2.25rem, 5vw, 3.75rem)`, 1.1): Section headings and major service messages.
- **Title** (600, `1.5rem`, 1.2): Card titles and grouped content.
- **Body** (400, `1rem`, 1.6): Explanatory copy, limited to roughly 65 characters per line where possible.
- **Label** (500, `0.875rem`, 1.3, slight positive tracking): Navigation, service metadata, and supporting labels. Use sentence case by default.

### Named Rules

**The Practical Hierarchy Rule.** Make the main claim large and unmistakable. Use weight and spacing before adding decorative treatments.

## 4. Elevation

The system is flat by default. Depth comes from tonal layering, rounded containers, and occasional accent surfaces rather than a broad shadow vocabulary. Shadows should only appear when an interactive element needs to separate from its background or acknowledge hover.

### Shadow Vocabulary
- **Interactive lift** (`0 8px 24px rgba(32, 62, 92, 0.12)`): Reserved for a hovered primary surface or floating navigation treatment.

### Named Rules

**The Quiet Surface Rule.** Do not pair a strong border and a large soft shadow on the same card. Choose tonal contrast, a border, or a small tinted shadow.

## 5. Components

### Buttons
- **Shape:** Full pill (`9999px`) for primary actions.
- **Primary:** Deep ink background (#1A1A1A), white text, 56px height, and 32px horizontal padding.
- **Hover / Focus:** Shift toward black, translate upward by 1px at most, and use a visible keyboard focus ring.
- **Secondary / Ghost / Tertiary:** Prefer a text link with an arrow over a second filled button. Keep one clear primary CTA per intent.

### Cards / Containers
- **Corner Style:** Soft, not inflated. Use 10px to 18px depending on hierarchy.
- **Background:** White for primary content, soft surface for grouped information, and Clear blue for one emphasized feature.
- **Shadow Strategy:** Flat at rest. Use the interactive lift shadow only for a state change.
- **Border:** Hairline gray for fields and structural separation. Avoid decorative side stripes.
- **Internal Padding:** 16px for compact controls, 24px for standard content, and 32px for feature panels.

### Inputs / Fields
- **Style:** White surface, hairline gray border, 8px radius, 48px minimum height, and 16px horizontal padding.
- **Focus:** Change the border to Clear blue and add a visible, low-opacity focus ring.
- **Error / Disabled:** Keep error messaging inline below the field. Disabled controls must reduce contrast without becoming ambiguous.

### Navigation
- **Style:** Compact, single-line navigation with Geist Variable at 14px. Use muted graphite at rest and working ink on hover or active state.
- **CTA:** One deep ink pill labeled “Book a consultation”. Do not duplicate that intent with “Start a project” elsewhere.
- **Mobile:** Collapse to a native menu surface while retaining the same order and primary CTA.

### Service Panels

Large color-block and dark panels are reserved for actual service hierarchy. They should contain a clear service name, a short description, and one direct link to the consultation path. Avoid fake dashboards or decorative status metrics.

## 6. Do's and Don'ts

### Do:
- **Do** lead with the business outcome, not implementation vocabulary.
- **Do** use Geist Variable with tight display tracking no smaller than `-0.04em`.
- **Do** keep body copy near 65 characters per line and use `text-wrap: balance` for headings.
- **Do** use Clear blue (#88B0D3) as the one chromatic accent.
- **Do** preserve generous whitespace and vary section alignment to show hierarchy.
- **Do** keep primary actions usable with keyboard and touch input.
- **Do** support reduced motion and maintain WCAG 2.2 AA contrast.

### Don't:
- **Don't** use generic AI-agency aesthetics, vague claims about innovation, overcomplicated technical jargon, or template-like SaaS dashboards.
- **Don't** use purple or blue gradients, neon accents, or glassmorphism as a default surface treatment.
- **Don't** use three equal feature cards when an asymmetric composition communicates the offer better.
- **Don't** repeat tiny uppercase tracked eyebrows above every section heading.
- **Don't** use large rounded-corner icon badges, decorative grid backgrounds, or fake product screenshots.
- **Don't** use pure black as the page background. Deep ink is a content surface and CTA color, not the global canvas.
- **Don't** rely on muted graphite for essential copy without checking contrast.
- **Don't** introduce duplicate CTA intents such as “Book a consultation” and “Start a project”.

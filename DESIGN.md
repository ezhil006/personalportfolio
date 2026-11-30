# DESIGN.md — Elite Developer Leadership Portfolio
> **Source of Truth** — Extracted from Stitch MCP project `7861620439971031596`
> Design System: **Obsidian & Electric**

---

## 🎨 Color Palette

### Core Brand Colors
| Role | Token | Hex |
|---|---|---|
| Background | `background` | `#131314` |
| Surface | `surface` | `#131314` |
| Surface Dim | `surface-dim` | `#131314` |
| Surface Bright | `surface-bright` | `#3a393a` |
| Surface Container Lowest | `surface-container-lowest` | `#0e0e0f` |
| Surface Container Low | `surface-container-low` | `#1c1b1c` |
| Surface Container | `surface-container` | `#201f20` |
| Surface Container High | `surface-container-high` | `#2a2a2b` |
| Surface Container Highest | `surface-container-highest` | `#353436` |

### Text Colors
| Role | Token | Hex |
|---|---|---|
| On Surface | `on-surface` | `#e5e2e3` |
| On Surface Variant | `on-surface-variant` | `#c2c6d6` |
| Outline | `outline` | `#8c909f` |
| Outline Variant | `outline-variant` | `#424754` |

### Primary (Electric Blue)
| Role | Token | Hex |
|---|---|---|
| Primary | `primary` | `#adc6ff` |
| On Primary | `on-primary` | `#002e6a` |
| Primary Container | `primary-container` | `#4d8eff` |
| On Primary Container | `on-primary-container` | `#00285d` |
| Inverse Primary | `inverse-primary` | `#005ac2` |
| Primary Fixed | `primary-fixed` | `#d8e2ff` |
| Primary Fixed Dim | `primary-fixed-dim` | `#adc6ff` |

### Secondary (Neon Violet)
| Role | Token | Hex |
|---|---|---|
| Secondary | `secondary` | `#d0bcff` |
| On Secondary | `on-secondary` | `#3c0091` |
| Secondary Container | `secondary-container` | `#571bc1` |
| On Secondary Container | `on-secondary-container` | `#c4abff` |

### Tertiary (Emerald)
| Role | Token | Hex |
|---|---|---|
| Tertiary | `tertiary` | `#4edea3` |
| On Tertiary | `on-tertiary` | `#003824` |
| Tertiary Container | `tertiary-container` | `#00a572` |

### Error
| Role | Token | Hex |
|---|---|---|
| Error | `error` | `#ffb4ab` |
| On Error | `on-error` | `#690005` |
| Error Container | `error-container` | `#93000a` |

---

## ✍️ Typography

| Style | Font | Size | Weight | Line Height | Tracking |
|---|---|---|---|---|---|
| `headline-xl` | Geist | 48px | 700 | 1.1 | -0.02em |
| `headline-lg` | Geist | 32px | 600 | 1.2 | -0.01em |
| `headline-lg-mobile` | Geist | 24px | 600 | 1.2 | — |
| `body-md` | Geist | 16px | 400 | 1.6 | — |
| `code-sm` | JetBrains Mono | 14px | 450 | 1.5 | — |
| `label-xs` | JetBrains Mono | 12px | 500 | 1 | 0.05em |

### Font Strategy
- **Geist** — Headlines, body copy. Geometric precision, high legibility.
- **JetBrains Mono** — Technical accents: labels, code snippets, status tags, metadata.

---

## 📐 Spacing (4px Baseline Grid)

| Token | Value |
|---|---|
| `base` | 4px |
| `xs` | 8px |
| `sm` | 16px |
| `md` | 24px |
| `lg` | 40px |
| `xl` | 64px |
| `gutter` | 24px |
| `margin` | 32px |

### Grid System
- **Desktop:** 12 columns / 24px gutters / 32px side margins / 1280px max-width
- **Tablet:** 8 columns / 16px gutters / 24px side margins
- **Mobile:** 4 columns / 16px gutters / 16px side margins

---

## 🔲 Shape / Border Radius

| Usage | Size | Tailwind |
|---|---|---|
| Small (tags, checkboxes) | 4px | `rounded` |
| Medium (buttons, inputs, cards) | 8px | `rounded-lg` |
| Large (modals, containers) | 12px | `rounded-xl` |
| Pills | 9999px | `rounded-full` |

---

## 🪟 Elevation & Glassmorphism

| Level | Style |
|---|---|
| 0 — Base | `#0A0A0B` solid |
| 1 — Surface | `#111112` + 1px `white/10` border |
| 2 — Overlays | Translucent + 20px `backdrop-blur` + 1px `white/15` border |
| Active glow | `box-shadow: 0px 0px 15px rgba(59, 130, 246, 0.2)` |

### Glass Card Recipe
```css
background: rgba(255, 255, 255, 0.03);
backdrop-filter: blur(12px);
border: 1px solid rgba(255, 255, 255, 0.1);
```

---

## 🧩 Components

### Primary Button
```
Background: #4d8eff (primary-container)
Text: #002e6a (on-primary)
Padding: 16px 32px
Radius: 8px
Hover glow: 0 0 20px rgba(173, 198, 255, 0.4)
```

### Ghost Button
```
Background: transparent
Border: 1px solid rgba(255, 255, 255, 0.2)
Text: white
Hover: bg rgba(255,255,255,0.05), border opacity 30%
```

### Tech Chips / Tags
```
Font: JetBrains Mono, 12px, 500
Background: rgba(208, 188, 255, 0.1)  [violet tint]
Text: #d0bcff (secondary)
Radius: 4px
Padding: 4px 12px
```

### Input Fields
```
Background: #111112
Border: 1px solid rgba(255, 255, 255, 0.1)
Focus border: #adc6ff (primary)
Focus glow: 0 0 0 1px rgba(173, 198, 255, 0.3)
Label: JetBrains Mono, uppercase, 12px
```

### Code Blocks
```
Background: #050505 (darker than base — "inset" feel)
Syntax: high-contrast neon theme
Font: JetBrains Mono
```

---

## 🎬 Animation Spec

### Hero Entrance (Stagger)
```
type: spring, stiffness: 100, damping: 20
y: 40 → 0, opacity: 0 → 1
stagger delay: 0.15s between elements
mask reveal from bottom
```

### Scroll Reveals
```
whileInView: { opacity: 1, y: 0 }
initial: { opacity: 0, y: 30 }
viewport: { once: true, amount: 0.2 }
transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] }
```

### Card 3D Tilt
```
rotateX: ±10deg, rotateY: ±10deg
perspective: 1000px
transition: { type: spring, stiffness: 300, damping: 30 }
```

### Parallax
```
scroll-driven y displacement: -50px to +50px
useScroll + useTransform from framer-motion
```

### Magnetic Button
```
translate: (mouseX - centerX) * 0.2, (mouseY - centerY) * 0.2
transition: cubic-bezier(0.23, 1, 0.32, 1) 0.3s
```

### Lenis Smooth Scroll
```
lerp: 0.08
duration: 1.2
smoothWheel: true
wheelMultiplier: 1
touchMultiplier: 2
```

---

## 📋 Page Structure

1. **Navbar** — Fixed, glassmorphic, scroll progress bar
2. **Hero** — Full viewport, WebGL aurora, 3D prism, stagger entrance
3. **About Bento Grid** — 3-col: Leadership / AI / Academic
4. **Tech Constellation** — Chip cloud with hover glows
5. **Featured Projects** — Alternating image+text, 3D tilt, parallax
6. **Timeline** — Journey & Growth, vertical with glowing nodes
7. **Contact** — Glass card, ambient orb, animated form
8. **Footer** — Social links, copyright

---

## 🖼️ Screen Assets (from Stitch)

### Thumbnail
`https://lh3.googleusercontent.com/aida/AP1WRLuS4__L-0RQJiMykdtZyrajPAM-Z3PgSsiBc_...`

### Design System Screens
- Theme & Color Palette
- Styling & Lookbook
- Inspiration & Concept
- Marketing & Launch Plan

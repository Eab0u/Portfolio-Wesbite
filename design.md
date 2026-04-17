# Design System: Kinetic Telemetry

## 1. Overview & Creative North Star

**Theme: "Holographic Apex"**

Derived directly from two reference images: neon-wireframe F1 cars at speed against a deep midnight-navy void. The visual language is cinematic telemetry — not a portfolio that _looks_ like tech, but one that _feels_ like a live engineering feed from a race pit wall.

Every layout decision, color choice, and animation should evoke:
- The glow of a heads-up display in a dark cockpit
- Neon light bleeding through motion-blurred air
- Precision geometry moving at 300 km/h

---

## 2. Color Palette

Extracted directly from the reference images. The background is **midnight navy**, not black — there is a blue undertone that makes the neons vibrate more intensely.

### Core Colors

| Token | Hex | Usage |
|---|---|---|
| `--bg-void` | `#060810` | Page root background — deepest layer |
| `--bg-deep` | `#080C1A` | Large section backgrounds |
| `--bg-surface` | `#0D1225` | Primary container / card background |
| `--bg-raised` | `#111830` | Elevated panels, nav |
| `--bg-overlay` | `#1A2240` | Modals, dropdowns (80% opacity + blur) |
| `--border-ghost` | `#1E2D4A` | Subtle structural borders |
| `--border-active` | `#2A4060` | Focused/hovered borders |

### Neon Accents

| Token | Hex | Usage |
|---|---|---|
| `--cyan-core` | `#00D4FF` | Primary accent — outlines, active states, links |
| `--cyan-bright` | `#4DE8FF` | Highlight tips, icon stroke max brightness |
| `--cyan-dim` | `#00899F` | Secondary labels, inactive icons |
| `--cyan-glow` | `rgba(0, 212, 255, 0.15)` | Ambient glow / box-shadow bloom |
| `--red-core` | `#FF1E4B` | Secondary accent — danger, speed, emphasis |
| `--red-bright` | `#FF5070` | Hover state on red elements |
| `--red-dim` | `#8C0A22` | Subtle red tint on dark surfaces |
| `--red-glow` | `rgba(255, 30, 75, 0.15)` | Red ambient glow |
| `--white-pure` | `#FFFFFF` | Display headlines, icon max-brightness tips |
| `--text-primary` | `#D8E8F0` | Body text — cool-tinted off-white |
| `--text-secondary` | `#7A9BB0` | Labels, metadata, captions |
| `--text-muted` | `#3D5A6A` | Disabled / placeholder |

### Dual-Accent Rule
The cyan and red are **co-equal accents** — never use one without the other being present somewhere on the same screen. This mirrors the reference images where cyan wireframe + red speed streaks create a visual tension that reads as "velocity." A page that is all-cyan is too cold; all-red is too aggressive. Balance is: ~70% cyan for structure, ~30% red for energy.

---

## 3. Background Treatment

### Layering System
Pages are built as stacked depth layers, not flat containers:

```
z-layer 0 (void):     #060810  — full page background
z-layer 1 (deep):     #080C1A  — large section fills
z-layer 2 (surface):  #0D1225  — card/panel body
z-layer 3 (raised):   #111830  — header areas, active elements
z-layer 4 (float):    #1A2240 @ 80% + backdrop-blur(20px)  — modals
```

### Speed Lines / Motion Streak Pattern
A core background element derived from both reference images. Apply to hero sections and section dividers:
- Thin diagonal lines (0.5–1px) radiating from an off-center vanishing point
- Alternate colors: `--cyan-core` at 8% opacity and `--red-core` at 5% opacity
- Lines converge toward the right side (simulating forward motion)
- Implement as SVG pattern or CSS `linear-gradient` repeating at 2–4deg intervals
- Add a subtle radial fade so lines are brightest at center, fade to transparent at edges

### Grid Overlay
All `z-layer 1` backgrounds should have a subtle grid:
- 40px × 40px grid
- 1px lines at `--cyan-core` 4% opacity
- Creates the telemetry-HUD data-grid feel without visual noise

### Reflective Surface
For the hero section floor/ground plane (inspired by the wet-track reflection in image 2):
- A linear gradient at the bottom of the hero: from `--bg-deep` to transparent
- A faint mirrored/blurred copy of key elements (the car image, hero text) at 15% opacity
- This adds cinematic depth without needing actual 3D

---

## 4. Typography

### Font Stack

| Role | Font | Fallback |
|---|---|---|
| Display / Headlines | **Space Grotesk** | system-ui, sans-serif |
| Body | **Inter** | system-ui, sans-serif |
| Technical / Data | **JetBrains Mono** | 'Courier New', monospace |

### Scale & Treatment

| Token | Font | Size | Weight | Letter Spacing | Color |
|---|---|---|---|---|---|
| `display-xl` | Space Grotesk | 72–96px | 700 | -0.04em | `--white-pure` |
| `display-lg` | Space Grotesk | 48–64px | 700 | -0.03em | `--white-pure` |
| `heading-md` | Space Grotesk | 28–36px | 600 | -0.02em | `--text-primary` |
| `heading-sm` | Space Grotesk | 20–24px | 600 | -0.01em | `--text-primary` |
| `body-lg` | Inter | 16–18px | 400 | 0 | `--text-primary` |
| `body-sm` | Inter | 14px | 400 | 0 | `--text-secondary` |
| `label-mono` | JetBrains Mono | 11–13px | 400 | +0.1em | `--cyan-core` |
| `data-mono` | JetBrains Mono | 13–16px | 500 | 0 | `--text-primary` |

### Rules
- All numbers (stats, percentages, dates, years) use `JetBrains Mono`
- All category labels / metadata tags use `label-mono` — uppercase, cyan, tracked out
- Headlines in hero sections should have a subtle `text-shadow: 0 0 40px rgba(0,212,255,0.3)` for the neon-bleed effect
- Never use warm grays — every neutral must have a cool blue undertone

---

## 5. Glow & Border Effects

### Neon Line Effect
For decorative lines that mirror the car wireframe outlines in the reference images:
```css
/* Cyan neon line */
border: 1px solid #00D4FF;
box-shadow: 0 0 6px #00D4FF, 0 0 12px rgba(0, 212, 255, 0.4), inset 0 0 6px rgba(0, 212, 255, 0.1);

/* Red neon line */
border: 1px solid #FF1E4B;
box-shadow: 0 0 6px #FF1E4B, 0 0 12px rgba(255, 30, 75, 0.4), inset 0 0 6px rgba(255, 30, 75, 0.1);
```

### Ambient Card Glow (Active State)
```css
box-shadow:
  0 0 0 1px rgba(0, 212, 255, 0.2),
  0 0 20px rgba(0, 212, 255, 0.08),
  0 0 60px rgba(0, 212, 255, 0.04);
```

### Ghost Border (Default Card State)
```css
border: 1px solid rgba(30, 45, 74, 0.8);  /* --border-ghost */
```

### Status Ribbon
A 2px top border on active/featured cards that pulses:
```css
border-top: 2px solid #00D4FF;
box-shadow: 0 -2px 12px rgba(0, 212, 255, 0.5);
animation: pulse-ribbon 2s ease-in-out infinite;

@keyframes pulse-ribbon {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.4; }
}
```

### Corner Accent (Signature Detail)
The ◆ diamond icon visible in the bottom-right corner of both reference images — use as a micro-detail on featured cards:
- Small (8–12px) diamond/rhombus shape in `--cyan-core`
- Positioned at card corners
- Adds the "holographic targeting reticle" feel

---

## 6. Component Specifications

### Cards — "Telemetry Pods"

```
┌──────────────────────────────┐  ← 2px cyan top border (status ribbon)
│ [LABEL-MONO CATEGORY TAG]    │  ← bg: #111830
│                              │
│ Heading Text Here            │  ← bg: #0D1225
│ Body description text sits   │
│ here at --text-secondary     │
│                              │
│ [STAT]  [STAT]  [STAT]       │  ← monospace numbers
│ ────────────────────────     │  ← ghost border separator
│ [CTA BUTTON]          [→]    │  ← bg: #080C1A
└──────────────────────────────┘
```

- **Corner radius:** 0px — sharp corners everywhere
- **Default border:** 1px solid `--border-ghost`
- **Hover:** border shifts to `--cyan-core` at 40% opacity, add ambient glow
- **Hover transition:** 80ms — fast. F1 doesn't do slow.
- **Padding:** 24px top/sides, 20px bottom

### Buttons — "Ignition Variants"

**Primary (Cyan Fill):**
```css
background: #00D4FF;
color: #060810;
font-family: 'Space Grotesk';
font-weight: 600;
letter-spacing: 0.05em;
text-transform: uppercase;
border-radius: 0;
padding: 12px 28px;
border: none;
/* Hover: */
box-shadow: 0 0 20px rgba(0, 212, 255, 0.5), inset 0 0 20px rgba(255,255,255,0.1);
```

**Secondary (Ghost Cyan):**
```css
background: transparent;
color: #00D4FF;
border: 1px solid rgba(0, 212, 255, 0.4);
border-radius: 0;
/* Hover: */
background: rgba(0, 212, 255, 0.08);
border-color: #00D4FF;
```

**Tertiary (Ghost Red — use for destructive/contrast actions):**
```css
background: transparent;
color: #FF1E4B;
border: 1px solid rgba(255, 30, 75, 0.4);
border-radius: 0;
```

### Navigation Bar

- Background: `--bg-raised` (`#111830`) at 90% opacity + `backdrop-blur(12px)`
- Bottom border: 1px solid `--border-ghost`
- Active nav link: `--cyan-core` with a 2px underline + glow
- Inactive: `--text-secondary`

### Input Fields — "Data Entry"

```css
background: transparent;
border: none;
border-bottom: 1px solid rgba(122, 155, 176, 0.3);
color: --text-primary;
font-family: 'JetBrains Mono';

/* Focus */
border-bottom: 2px solid #00D4FF;
box-shadow: 0 2px 8px rgba(0, 212, 255, 0.2);
```

Labels: always visible above the field, `label-mono` style.

### Tags / Badges

```css
background: rgba(0, 212, 255, 0.08);
border: 1px solid rgba(0, 212, 255, 0.25);
color: #4DE8FF;
font-family: 'JetBrains Mono';
font-size: 11px;
letter-spacing: 0.1em;
text-transform: uppercase;
padding: 3px 10px;
border-radius: 0;
```

---

## 7. Spacing System

Based on an 8px base unit. F1 uses precise engineering tolerances — spacing should feel deliberate, not generous.

| Token | Value | Usage |
|---|---|---|
| `space-1` | 4px | Micro gaps (icon → label) |
| `space-2` | 8px | Tight component internals |
| `space-3` | 16px | Component padding |
| `space-4` | 24px | Card padding, section sub-items |
| `space-5` | 40px | Between components |
| `space-6` | 64px | Section spacing |
| `space-7` | 96px | Major section breaks |
| `space-8` | 128px | Hero vertical rhythm |

### Asymmetric Layout Rule
Avoid perfectly centered, symmetric layouts. Use offset grids:
- Main content: left-aligned with `64px` left margin on desktop
- Supporting panels: offset to the right with `80–120px` margin
- Hero text can bleed slightly left of center (-5% offset)
- This creates the "engineer's workstation" feel from the reference

---

## 8. Animation Principles

Inspired by the sense of motion in the reference images — everything at speed.

| Interaction | Duration | Easing |
|---|---|---|
| Hover state change | 80ms | `ease-out` |
| Card glow on hover | 150ms | `ease-out` |
| Page transitions | 300ms | `cubic-bezier(0.4, 0, 0.2, 1)` |
| Pulse animations | 2000ms | `ease-in-out` infinite |
| Speed line entry | 600ms | `ease-out` |
| Neon flicker (rare) | 50ms | `steps(1)` |

**Rules:**
- No bouncy/springy animations — nothing feels soft
- Entrance animations should suggest lateral motion (slide from left) not vertical
- Glow effects on hover should appear instantly (80ms) — not gradually
- Reserve the slow pulse (2s) only for the status ribbon "live" indicator

---

## 9. Do's and Don'ts

### Do
- Use **0px border-radius** everywhere — no soft corners
- Apply the **cyan + red dual accent** rule on every screen
- Use **JetBrains Mono** for all numerical data
- Include **speed line patterns** in hero / transition sections
- Use **tonal layering** (dark navy stacking) instead of shadows for depth
- Keep **hover states fast** (≤ 150ms)

### Don't
- Use **pure black** (`#000000`) for backgrounds — always navy-tinted
- Use **warm grays** — all neutrals must be cool-toned
- Use **drop shadows** — use glow + tonal shift instead
- Use **rounded icons** — all iconography must be sharp/angular/line-based
- Use **slow transitions** (> 300ms) for hover states
- Use **one accent color** in isolation — cyan and red travel together

---

## 10. Reference Assets

| File | Notes |
|---|---|
| `Gemini_Generated_Image_fpamtkfpamtkfpam.png` | F1 car wireframe — top view, radial speed lines, cyan + red streaks |
| `Gemini_Generated_Image_abu0z2abu0z2abu0.png` | F1 car side — cinematic depth, wet-track reflection, dominant red glow |
| `Portfolio website animation.mp4` | Motion reference — use for timing/easing of animated elements |

**Director's Note:**
Every element on screen should feel like it belongs to a live telemetry feed. If a layout looks too balanced, offset it. If a page looks too dark, it's probably right — then add one neon line. The reference images have almost no light except the car itself. Let the neon do the work.

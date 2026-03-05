# Design Specifications - JFMDevfolio Landing Page

## Hero Section Specifications

### Layout Architecture
- **Type**: Two-column responsive Flexbox layout
- **Height**: Full viewport (min-height: 100vh)
- **Container**: Max-width 1400px, centered
- **Gap**: 3rem (48px) between columns
- **Breakpoint**: Stacks to single column at 1024px

---

## LEFT COLUMN - TEXT CONTENT

### 1. Main Heading
**HTML Element**: `<h1 class="hero-title">`

**Specifications**:
- **Font Size**: Responsive fluid sizing (clamp: 2.5rem - 6vw - 4.5rem)
- **Font Weight**: 800 (bold)
- **Line Height**: 1.1 (tight)
- **Color**: White (#ffffff)
- **Accent Word**: Gradient (orange to lighter orange)
- **Animation**: fadeInUp at 0.5s with 0.2s delay

**Example**:
```html
Hi — I'm <span class="accent">Joanna Faye Manio</span>
```

---

### 2. Subtitle
**HTML Element**: `<p class="hero-subtitle">`

**Specifications**:
- **Font Size**: Responsive (clamp: 1.2rem - 3vw - 1.5rem)
- **Font Weight**: 600
- **Color**: Orange (#ff6b35)
- **Text Transform**: None (could be UPPERCASE)
- **Margin Bottom**: 1.5rem
- **Animation**: fadeInUp at 0.8s with 0.4s delay

**Example**:
```
COMPUTER ENGINEERING
```

---

### 3. Description Paragraph
**HTML Element**: `<p class="hero-description">`

**Specifications**:
- **Font Size**: 1.1rem
- **Color**: Light gray (#c0c0d0)
- **Max Width**: 500px
- **Line Height**: 1.7 (generous spacing)
- **Margin Bottom**: 2rem (32px)
- **Animation**: fadeInUp at 0.8s with 0.6s delay

**Content**: 2-3 sentence professional bio

---

### 4. Call-to-Action Buttons
**HTML Element**: `<div class="button-group">` containing 2 buttons

#### Button 1: "Get in Touch" (Primary)
- **Background**: Linear gradient (orange → lighter orange)
- **Color**: White
- **Padding**: 1rem 2rem (16px 32px)
- **Border Radius**: 8px
- **Font Weight**: 600
- **Box Shadow**: Subtle shadow
- **Hover**: Scale 1.05 + enhanced shadow with glow
- **Transition**: 0.28s ease

#### Button 2: "View My Work" (Secondary)
- **Background**: Transparent
- **Border**: 2px solid orange
- **Color**: Orange
- **Padding**: 1rem 2rem
- **Border Radius**: 8px
- **Font Weight**: 600
- **Hover**: Background turns orange, text turns dark, glow effect
- **Transition**: 0.28s ease

**Animation**: Both buttons fadeInUp at 0.8s with 0.8s delay

---

### 5. Stats Row
**HTML Element**: `<div class="stats-row">` with 3 stat items

**Row Layout**:
- **Display**: Flex (horizontal)
- **Gap**: 3rem (48px) between items
- **Flex Wrap**: Wrap
- **Animation**: fadeInUp at 0.8s with 0.9s delay

#### Each Stat Item
**Structure**:
```
[Number]
[Label with line break]
```

**Specifications**:
- **Flex**: 1 1 120px (flexible, min 120px)
- **Number Font Size**: 2rem
- **Number Font Weight**: 800
- **Number Color**: Orange (#ff6b35)
- **Label Font Size**: 0.9rem
- **Label Color**: Gray (#7a7a8e)
- **Label Transform**: uppercase
- **Label Letter Spacing**: 0.05em

**Example**:
```
3
Years Studying
Computer Engineering
```

---

## RIGHT COLUMN - PROFILE CARD

### Profile Card Container
**HTML Element**: `<div class="profile-card">`

**Specifications**:
- **Width**: 100%, max 420px
- **Aspect Ratio**: 1 / 1.15 (portrait shape)
- **Background**: Dark semi-transparent (#1a1a24 with opacity)
- **Backdrop Filter**: blur(20px)
- **Border**: 1px solid orange with opacity (rgba)
- **Border Radius**: 16px
- **Padding**: 1.5rem (24px)
- **Box Shadow**: Large shadow (0 12px 40px)
- **Animation**: fadeInUp at 0.8s with 1.0s delay

**Hover State**:
- **Transform**: translateY(-8px) - lift up slightly
- **Border Color**: Full orange
- **Box Shadow**: Enhanced with glow effect
- **Transition**: 0.4s ease

---

### Profile Badge
**HTML Element**: `<span class="profile-badge">`

**Specifications**:
- **Position**: Absolute, top -12px, right 20px
- **Background**: Orange (#ff6b35)
- **Color**: White
- **Padding**: 0.4rem 0.9rem (6px 14px)
- **Border Radius**: 20px (pill shape)
- **Font Size**: 0.75rem
- **Font Weight**: Bold (600)
- **Letter Spacing**: 0.5px
- **Content**: "Available for Work"
- **Indicator**: Small animated pulse dot before text

---

### Profile Image
**HTML Element**: `<img class="profile-image">`

**Specifications**:
- **Width**: 100%
- **Height**: 70% of card
- **Object Fit**: cover
- **Border Radius**: 12px
- **Display**: block
- **Margin Bottom**: 1.5rem
- **Aspect Ratio**: Auto (based on image)
- **Background**: Subtle gradient overlay
- **Hover**: Scale 1.03 on image container

---

### Hire Me Button
**HTML Element**: `<button class="hire-button">`

**Specifications**:
- **Width**: 100%
- **Padding**: 0.8rem 1.5rem (12px 24px)
- **Background**: Linear gradient (orange → lighter orange)
- **Color**: White
- **Border**: None
- **Border Radius**: 8px
- **Font Weight**: 600
- **Font Size**: 1rem
- **Cursor**: pointer
- **Box Shadow**: Subtle
- **Margin Top**: 1rem
- **Animation**: fadeInUp at 0.8s with 1.1s delay

**Hover State**:
- **Transform**: Scale 1.05
- **Box Shadow**: Enhanced with glow
- **Transition**: 0.28s ease

---

## NAVBAR SPECIFICATIONS

### Fixed Navigation Bar
**HTML Element**: `<nav class="navbar">`

**Specifications**:
- **Position**: Fixed, top 0
- **Width**: 100%
- **Background**: Semi-transparent dark with blur (rgba + backdrop-filter)
- **Border Bottom**: 1px solid orange (with opacity)
- **Padding**: 1.5rem 2rem (24px 32px)
- **Display**: Flex, space-between, center aligned
- **Z-Index**: 1000
- **Animation**: slideDown (0s delay)

### Brand Text
**HTML Element**: `<div class="navbar-brand">`
- **Font Size**: 1.3rem
- **Font Weight**: 700
- **Letter Spacing**: 1px
- **Color**: Orange (#ff6b35)

### Nav Links
**HTML Element**: `<ul class="nav-links">`
- **Display**: Flex
- **Gap**: 2rem (32px)
- **List Style**: None

**Each Link**:
- **Color**: White (default)
- **Font Size**: 0.95rem
- **Position**: relative
- **Transition**: 0.4s ease

**Hover Underline Animation**:
- **Pseudo Element**: ::after
- **Height**: 2px
- **Width**: Animates from 0 to 100%
- **Color**: Orange
- **Position**: Bottom, left-aligned

---

## ANIMATION SPECIFICATIONS

### Fade-In-Up Keyframes
```css
@keyframes fadeInUp {
    from {
        opacity: 0;
        transform: translateY(30px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}
```

**Duration**: 0.8s (800ms)  
**Easing**: ease (default)  
**Fill Mode**: Both (starts hidden)

### Animation Timeline
| Element | Delay | Duration | Total |
|---------|-------|----------|-------|
| Navbar | 0s | 0.6s | 0.6s |
| Title | 0.2s | 0.8s | 1.0s |
| Subtitle | 0.4s | 0.8s | 1.2s |
| Description | 0.6s | 0.8s | 1.4s |
| Buttons | 0.8s | 0.8s | 1.6s |
| Stats | 0.9s | 0.8s | 1.7s |
| Profile Card | 1.0s | 0.8s | 1.8s |

---

## RESPONSIVE BREAKPOINTS

### Desktop (> 1024px)
- Two-column layout
- Full hero height
- Full-size typography
- Standard spacing

### Tablet (768px - 1024px)
- Single column (stacked)
- Reduced gap between sections
- Slightly smaller hero title
- Centered text alignment

### Mobile (480px - 768px)
- Single column, full width
- Reduced padding
- Smaller font sizes
- Flexible button group

### Small Mobile (< 480px)
- Extra small typography
- Minimal padding (0.5rem)
- Stack buttons vertically
- Profile card takes full width

---

## COLOR PALETTE

### Primary Colors
- **Dark Background**: `#0b0b0f` (Near black with blue tint)
- **Card Background**: `#1a1a24` (Dark gray-blue)

### Accent Colors
- **Primary Accent**: `#ff6b35` (Warm orange)
- **Accent Light**: `#ffaa5e` (Lighter orange)
- **Secondary Accent**: `#0b3d91` (Deep blue)

### Text Colors
- **Primary Text**: `#ffffff` (White)
- **Secondary Text**: `#c0c0d0` (Light gray)
- **Muted Text**: `#7a7a8e` (Dark gray)

### Backgrounds & Borders
- **Border Color**: `rgba(255, 107, 53, 0.2)` (Orange with 20% opacity)
- **Glow Color**: `rgba(255, 107, 53, 0.4)` (Orange with 40% opacity)

---

## SHADOW SPECIFICATIONS

### Shadow Levels
- **Small**: `0 4px 12px rgba(0, 0, 0, 0.3)`
- **Medium**: `0 8px 24px rgba(0, 0, 0, 0.4)`
- **Large**: `0 12px 40px rgba(0, 0, 0, 0.5)`
- **Glow**: `0 0 30px rgba(255, 107, 53, 0.4)`

---

## TYPOGRAPHY SCALE

### Sizes
- **Hero Title**: 2.5rem - 4.5rem (responsive)
- **Section Heading**: 1.6rem
- **Subtitle**: 1.2rem - 1.5rem (responsive)
- **Body Text**: 1rem - 1.1rem
- **Small Text**: 0.85rem - 0.95rem
- **Tiny Text**: 0.75rem

### Weights
- **Bold Heading**: 800
- **Semi Bold**: 600
- **Normal**: 400

### Line Heights
- **Tight**: 1.1 (headlines)
- **Normal**: 1.6 (default)
- **Loose**: 1.7 - 1.8 (descriptions)

---

## SPACING SCALE

All spacing uses the defined scale for consistency:

```
xs: 0.5rem (8px)
sm: 1rem (16px)
md: 1.5rem (24px)
lg: 2rem (32px)
xl: 3rem (48px)
```

---

## ACCESSIBILITY FEATURES

✅ **Implemented**:
- Color contrast > 4.5:1 WCAG AA
- Focus indicators on interactive elements
- Semantic HTML (h1, h2, nav, section, footer)
- Keyboard navigation support
- Reduced motion support (prefers-reduced-motion)
- ARIA labels where needed

---

## Browser Compatibility

- **Modern Browsers**: Full support
- **CSS Support**: Variables, Flexbox, Grid, Animations, Gradients
- **JavaScript**: ES6+
- **Fallbacks**: Graceful degradation for older browsers

---

## Performance Targets

- **First Paint**: < 2s
- **Animations**: 60fps (GPU accelerated)
- **Interaction Response**: < 100ms
- **File Size**: Landing CSS + JS < 100KB

---

End of Design Specifications ✨

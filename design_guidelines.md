# Design Guidelines: English Verb Mastery Platform

## Design Approach
**Reference-Based Approach** drawing from successful educational platforms (Duolingo's playfulness + Khan Academy's clarity + Grammarly's professionalism). This creates an approachable yet credible learning environment suitable for IELTS/TOEFL preparation.

## Typography
- **Primary Font**: Inter or DM Sans (Google Fonts) - clean, modern, highly readable
- **Accent Font**: Fraunces or Spectral for quotes - adds sophistication
- **Hierarchy**: 
  - Hero headline: 3xl/4xl, bold (font-bold)
  - Section headers: 2xl/3xl, semibold
  - Card titles: xl, semibold
  - Body text: base/lg, normal weight
  - Quotes: lg/xl, italic with accent font

## Layout System
**Spacing Primitives**: Tailwind units of 4, 6, 8, 12, 16, 20 for consistent rhythm
- Section padding: py-16 md:py-20 lg:py-24
- Card spacing: p-6 md:p-8
- Element gaps: gap-6 to gap-8 for grids

## Page Structure

### Hero Section (80vh minimum)
- **Background**: Large hero image showing diverse students studying/collaborating (bright, aspirational feel)
- **Layout**: Centered content with max-w-4xl
- **CTA Button**: Primary button with backdrop-blur background overlay for contrast
- Mission statement prominently displayed with supporting subtext

### Quote Carousel
- **Design**: Card-based carousel with elegant transitions
- **Layout**: Centered quotes with attribution, max-w-3xl
- **Controls**: Subtle dot indicators + auto-rotation every 6 seconds
- **Treatment**: Soft shadow cards with generous padding (p-8 md:p-12)

### Why Verbs Matter (Three Cards)
- **Grid**: grid-cols-1 md:grid-cols-3 with gap-6
- **Card Design**: Elevated cards with subtle hover lift effect
- **Icons**: Use Heroicons (outline style) - lightning bolt (Action), clock (Tense), shield check (Confidence)
- **Content**: Icon at top, bold title, 2-3 line description

### Verb Playground (Interactive Widget)
- **Layout**: Two-column on desktop (md:grid-cols-2), stacked on mobile
- **Verb of the Day**: Featured card with badge "Daily Pick", includes pronunciation hint
- **Quick Conjugator**: Clean input field + instant results table below
- **Design**: Distinct container (different background treatment) to highlight interactivity

### Social Proof
- **Layout**: Three testimonial cards in grid-cols-1 md:grid-cols-3
- **Design**: Quote marks, student name/role, star rating or achievement badge
- **Treatment**: Lighter background cards with subtle borders

### Call-to-Action Section
- **Layout**: Centered content with dual CTAs (Blog + Contact)
- **Background**: Gradient or subtle pattern background for distinction
- **Spacing**: Generous py-20 to create importance

## Component Library

**Buttons**
- Primary: Solid with rounded corners, medium padding (px-6 py-3)
- Secondary: Outlined variant
- Backdrop blur for image overlays

**Cards**
- Rounded corners (rounded-lg to rounded-xl)
- Subtle shadows (shadow-md, shadow-lg on hover)
- Padding: p-6 md:p-8

**Form Inputs** (Conjugator)
- Clean borders, rounded-md
- Focus states with ring treatment
- Ample padding for touch targets

**Navigation**
- Sticky header with subtle shadow on scroll
- Logo + primary navigation links + CTA button
- Hamburger menu on mobile

## Images

**Hero Image**: 
Wide landscape image showing diverse, engaged students in modern learning environment - bright, aspirational, professional atmosphere. Should feel international and inclusive. Position: Full-width hero background with content overlay.

**Optional Supporting Images**: Small icons or illustrations for "Why Verbs Matter" cards can enhance visual interest, but not required if iconography is strong.

## Animation Guidelines
**Minimal and Purposeful**:
- Quote carousel: Smooth fade transitions (300ms)
- Card hover: Subtle lift effect (translateY -2px)
- Conjugator results: Quick fade-in when displaying
- Scroll-triggered: Gentle fade-up for sections (use Intersection Observer)
- NO distracting parallax or excessive motion

## Accessibility
- Proper ARIA labels for carousel controls
- Focus states on all interactive elements
- Semantic HTML structure (header, nav, main, section, footer)
- Color contrast meeting WCAG AA standards minimum

**Key Principle**: Create a professional, trustworthy educational platform that balances visual appeal with learning functionality. Students should feel confident this tool will help them succeed.
# WordWise - English Verb Learning Platform

## Overview

WordWise is a production-ready static website helping IELTS/TOEFL students and professionals master English verbs. Built with plain HTML, CSS, and JavaScript (no frameworks), the platform features interactive learning tools including a "Verb of the Day" feature, Quick Conjugator, educational blog, and contact form, all presented through a modern dark theme interface with teal/cyan accent colors.

## Recent Changes (January 2025)

**Major Architectural Update**: Converted from React SPA to static multi-page HTML site per user requirements.
- Removed all React, Vue, and framework dependencies
- Implemented plain HTML/CSS/JavaScript architecture
- Maintained all interactive features (carousel, verb conjugator, form validation, etc.)
- Preserved modern design system and accessibility features
- Kept WCAG 2.2 AA compliance and SEO optimization

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Static Site Architecture

**File Structure**
```
static/
├── index.html          # Homepage with hero, carousel, playground, testimonials
├── blog.html           # Blog listing with search/filter
├── contact.html        # Contact form with validation
├── posts/
│   ├── post-1.html    # "10 Essential Verbs for IELTS Success"
│   └── post-2.html    # "Mastering Phrasal Verbs"
├── assets/
│   ├── styles.css     # Complete design system and responsive layouts
│   ├── main.js        # All interactive features (vanilla JS)
│   ├── hero.png       # Hero background image
│   └── favicon.svg    # Site favicon
├── robots.txt         # Search engine crawling rules
└── sitemap.xml        # SEO sitemap
```

**Frontend Technologies**
- Plain HTML5 with semantic markup for accessibility
- Vanilla CSS3 with CSS custom properties (CSS variables) for theming
- Vanilla JavaScript (ES6+) for all interactive features
- No build tools, frameworks, or dependencies required
- All code runs directly in the browser

**Design System**
- CSS variables for theming (`--background`, `--foreground`, `--primary`, etc.)
- Teal/cyan primary color (HSL: 180 85% 45%) throughout
- Dark mode support via `data-theme` attribute on `<html>` element
- Custom elevation system using `--elevate-1` and `--elevate-2` for interactions
- Responsive design with mobile-first breakpoints using media queries
- Typography: System fonts for performance (fallback to sans-serif)

### Backend Architecture

**Server Framework**
- Express.js for HTTP server and API routing
- TypeScript for type safety across frontend and backend
- HTTP server created via Node's `createServer` for potential WebSocket support

**API Design**
- RESTful API structure with `/api` prefix convention
- JSON request/response format
- Request logging middleware capturing method, path, status, duration, and response data
- Session-based architecture prepared (via connect-pg-simple for PostgreSQL sessions)

**Code Organization**
- Monorepo structure with shared types between client and server
- `server/routes.ts` - API endpoint registration
- `server/storage.ts` - Data access layer abstraction
- `shared/schema.ts` - Shared database schema and validation types

### Data Storage Solutions

**Database**
- PostgreSQL as the primary database (configured for Neon serverless)
- Drizzle ORM for type-safe database queries and migrations
- Schema-first approach with Zod validation for runtime type checking
- Current schema includes basic user authentication (username/password)

**Storage Abstraction**
- `IStorage` interface defining CRUD operations
- `MemStorage` in-memory implementation for development/testing
- Designed for easy swap to PostgreSQL implementation via Drizzle
- Methods: `getUser()`, `getUserByUsername()`, `createUser()`

**Session Management**
- connect-pg-simple configured for PostgreSQL-backed sessions
- Express session middleware prepared for authentication flows

### Design System & UX Architecture

**Visual Design Principles**
- Reference-based approach drawing from Duolingo (playfulness), Khan Academy (clarity), and Grammarly (professionalism)
- Consistent spacing system using Tailwind units (4, 6, 8, 12, 16, 20)
- Card-based UI with elevation effects on hover
- Section padding: `py-16 md:py-20 lg:py-24` for rhythm

**Page Structure**
- Hero section with full-viewport background imagery and gradient overlay
- Quote carousel with auto-rotation (6-second intervals)
- Educational content cards in responsive grids (1-column mobile, 3-column desktop)
- Interactive "Verb Playground" widget with two-column layout
- Social proof section with testimonial cards
- Call-to-action sections with gradient backgrounds

**Theme & Colors**
- Modern dark theme with teal/cyan accent color (HSL: 180 85% 45-50%)
- Light mode also available with theme toggle
- Color system uses CSS custom properties for easy theming
- Primary brand color changed from blue to teal for modern, fresh aesthetic

**Accessibility (WCAG 2.2 AA Compliant)**
- Semantic HTML5 structure (header, main, footer, nav, article)
- All pages use proper `<main>` element for main content
- ARIA labels on navigation and interactive elements
  - Header has `role="banner"` and navigation has `aria-label`
  - Mobile menu button has `aria-label` and `aria-expanded`
  - Footer has `role="contentinfo"`
- Keyboard navigation support via Radix UI primitives
- Focus-visible states for all interactive components
- Proper heading hierarchy (h1, h2, h3) for screen readers
- All form fields have associated labels
- Color contrast meets WCAG AA standards

**SEO Optimization**
- Comprehensive meta tags in index.html:
  - Meta description for search engines
  - Canonical link tags
  - Open Graph tags for social media (Facebook)
  - Twitter Card tags for Twitter sharing
  - JSON-LD structured data for Organization schema
- Dynamic page titles and meta descriptions for all routes
- Sitemap.xml with all pages and proper priority/frequency
- Robots.txt configured to allow crawling
- Favicon files (SVG with placeholder for ICO/PNG)
- Proper semantic HTML for better crawlability

## External Dependencies

### Core Libraries
- **React 18** - UI rendering and component lifecycle
- **TypeScript** - Type safety across entire codebase
- **Vite** - Build tooling and dev server with HMR
- **Express.js** - HTTP server framework
- **Wouter** - Lightweight routing solution

### UI Component Libraries
- **Shadcn UI** - Pre-built accessible components
- **Radix UI** - Headless component primitives (accordion, dialog, dropdown, popover, select, tabs, toast, etc.)
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Icon library for consistent iconography
- **class-variance-authority** - Type-safe variant styling
- **cmdk** - Command palette component

### Database & ORM
- **@neondatabase/serverless** - Neon PostgreSQL serverless driver
- **Drizzle ORM** - TypeScript ORM with migrations
- **drizzle-zod** - Zod schema integration for Drizzle
- **connect-pg-simple** - PostgreSQL session store

### Data Management
- **TanStack Query v5** - Server state management, caching, and synchronization
- **React Hook Form** - Form state management
- **@hookform/resolvers** - Form validation resolvers
- **Zod** - Runtime type validation and schema definition

### Development Tools
- **tsx** - TypeScript execution for development
- **esbuild** - Fast JavaScript bundler for production builds
- **PostCSS** - CSS processing with Tailwind and Autoprefixer
- **@replit/vite-plugin-*** - Replit-specific development tooling (error overlay, cartographer, dev banner)

### Fonts & Assets
- **Google Fonts** - Inter, Spectral fonts for typography
- **date-fns** - Date manipulation utilities
- **embla-carousel-react** - Carousel/slider component for quote rotation

### Utility Libraries
- **clsx** - Conditional className composition
- **nanoid** - Unique ID generation
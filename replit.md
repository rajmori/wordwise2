# VerbMastery - English Verb Learning Platform

## Overview

VerbMastery is an educational web application designed to help students and professionals master English verbs for IELTS, TOEFL preparation, and professional communication. The platform features interactive learning tools including a "Verb of the Day" feature and a Quick Conjugator, presented through an engaging, modern interface with carefully designed educational content sections.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server for fast HMR (Hot Module Replacement)
- Wouter for lightweight client-side routing (instead of React Router)
- Single-page application (SPA) architecture with component-based design

**UI Component System**
- Shadcn UI component library (New York style variant) for consistent, accessible components
- Radix UI primitives for headless, accessible base components
- Tailwind CSS for utility-first styling with custom theme configuration
- Design system based on HSL color variables for easy light/dark mode theming
- Typography: Inter/DM Sans for primary text, Spectral for accent quotes (Google Fonts)

**State Management**
- TanStack Query (React Query) for server state management and data fetching
- Local React state for UI interactions
- No global state management library (Redux/Zustand) - relies on React Query cache

**Styling Approach**
- Tailwind utility classes with custom design tokens
- CSS variables for theming (`--background`, `--foreground`, `--primary`, etc.)
- Custom elevation system using `--elevate-1` and `--elevate-2` for hover/active states
- Responsive design with mobile-first breakpoints (md:, lg:)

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

**Accessibility**
- Semantic HTML structure
- ARIA labels on interactive elements
- Keyboard navigation support via Radix UI primitives
- Focus-visible states for all interactive components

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
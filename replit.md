# Harish Vasan S Portfolio

## Overview

A modern, dark-themed portfolio website built for Harish Vasan S, showcasing work as a full-stack developer, AI/ML engineer, and DevOps enthusiast. The application features cinematic animations, smooth scrolling experiences, and an interactive skill visualization system. The site is designed with a futuristic aesthetic inspired by modern portfolio trends while maintaining a unique identity through custom motion design and interactive storytelling.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- **React 18** with TypeScript for type-safe component development
- **Vite** as the build tool and development server, providing fast HMR and optimized production builds
- **Wouter** for lightweight client-side routing (single-page application with minimal routes)

**UI Component System**
- **shadcn/ui** components built on Radix UI primitives for accessible, customizable UI elements
- **Tailwind CSS** for utility-first styling with custom design tokens
- **Framer Motion** for declarative animations and scroll-triggered effects
- Design system follows "New York" shadcn style with dark mode as the primary theme

**State Management & Data Fetching**
- **TanStack Query (React Query)** for server state management and API caching
- **React Hook Form** with Zod validation for form handling
- **KBar** for command palette functionality, enabling keyboard-driven navigation

**Animation Strategy**
- Cinematic scroll-based animations using Framer Motion's `whileInView` and viewport triggers
- Staggered children animations for list items and grids
- Custom orbital positioning system for skills visualization
- Typewriter effects for hero section text cycling

### Backend Architecture

**Server Framework**
- **Express.js** with TypeScript for RESTful API endpoints
- Minimal API surface with primary focus on contact form submission
- Development-only Vite integration for SSR and HMR support

**API Design**
- `/api/contact` - POST endpoint for contact form submissions with Zod schema validation
- `/api/contact` - GET endpoint for retrieving messages (admin functionality)
- JSON request/response format with explicit error handling

**Development vs Production**
- Development: Vite middleware integrated into Express for hot module replacement
- Production: Static file serving of pre-built client bundle

### Data Storage Solutions

**Current Implementation**
- **In-memory storage** using Map-based data structures for contact messages and user data
- Implements `IStorage` interface allowing for future database integration
- UUID-based ID generation for entities

**Database Schema (Drizzle ORM Ready)**
- PostgreSQL schema defined with Drizzle ORM
- Tables: `users` (authentication), `contact_messages` (form submissions)
- Schema uses `gen_random_uuid()` for primary keys
- Timestamps for message creation tracking

**Migration Strategy**
- Drizzle Kit configured for PostgreSQL migrations
- Schema-first approach with Zod validation derived from Drizzle schemas
- Environment variable `DATABASE_URL` expected for database connection

### Authentication and Authorization

**Current State**
- User schema exists but authentication is not currently implemented
- Prepared for future session-based authentication with `connect-pg-simple`
- Contact form is currently public (no authentication required)

### Styling & Design System

**Theme Configuration**
- Dark mode as primary theme with high-contrast color palette
- Custom color tokens: deep space blue-black background (#0b0f14), electric purple accent (#7C3AED)
- HSL-based color system with CSS custom properties for dynamic theming
- Border radius primitives: lg (9px), md (6px), sm (3px)

**Typography**
- Primary fonts: Inter and JetBrains Mono (loaded via Google Fonts)
- Type scale from sm (14px) to 6xl (96px) for responsive hierarchy
- Font weights optimized for readability in dark mode

**Component Variants**
- Class Variance Authority (CVA) for type-safe variant management
- Hover and active states using custom elevation utilities
- Outline buttons with semi-transparent borders for layered backgrounds

### Content Management

**Static Data Files**
- `projects.ts` - Project showcase data with title, description, tech stack, and links
- `skills.ts` - Skills organized by category with orbital positioning metadata
- `timeline.ts` - Professional journey, education, and achievements

**Data Structure**
- Projects: Categorized by type (AI/ML, full-stack, DevOps) with technology tags
- Skills: Three-tier orbital system (levels 1-3) for visual hierarchy
- Timeline: Type-based entries (experience, education, achievement) with period and highlights

## External Dependencies

### UI & Component Libraries
- **@radix-ui/** - 20+ accessible component primitives (accordion, dialog, dropdown, etc.)
- **shadcn/ui** - Pre-configured component system using Radix UI
- **cmdk** - Command palette interface
- **framer-motion** - Animation library for scroll effects and transitions
- **embla-carousel-react** - Touch-enabled carousel implementation
- **kbar** - Command bar for keyboard navigation
- **react-type-animation** - Typewriter effects for hero section

### Form & Validation
- **react-hook-form** - Form state management with performance optimization
- **@hookform/resolvers** - Zod schema resolver for form validation
- **zod** - TypeScript-first schema validation
- **drizzle-zod** - Schema generation from Drizzle ORM tables

### Database & ORM
- **@neondatabase/serverless** - Serverless PostgreSQL driver for Neon
- **drizzle-orm** - Lightweight TypeScript ORM
- **drizzle-kit** - Migration and schema management tool
- **connect-pg-simple** - PostgreSQL session store (prepared for future use)

### Utility Libraries
- **clsx** & **tailwind-merge** - Conditional className composition
- **class-variance-authority** - Type-safe component variants
- **date-fns** - Date manipulation and formatting
- **nanoid** - Compact unique ID generation
- **lucide-react** - Icon library with consistent styling

### Development Tools
- **@replit/vite-plugin-*** - Replit-specific development enhancements
- **esbuild** - Fast JavaScript bundler for server-side code
- **tsx** - TypeScript execution for development server
- **autoprefixer** - CSS vendor prefix automation

### Build & Deployment
- Production build uses Vite for client bundle and esbuild for server code
- Static assets served from `dist/public` directory
- Server bundle outputs to `dist/index.js`
- Environment-based configuration with NODE_ENV detection
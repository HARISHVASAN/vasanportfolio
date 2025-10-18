# Design Guidelines: Harish Vasan S Portfolio

## Design Approach
**Reference-Based Approach**: Inspired by Dennis Snellenberg's portfolio aesthetic (modern, cinematic, motion-rich) but creating a completely unique experience with futuristic motion, strong typography, and AI/DevOps engineering focus.

## Core Design Principles
- **Cinematic Scrolling**: Smooth, theatrical page transitions with scroll-triggered animations
- **High Contrast Dark Aesthetic**: Professional, futuristic feel emphasizing technical expertise
- **Motion as Communication**: Animations serve to guide attention and create narrative flow
- **Minimalist Typography**: Clean, modern typefaces with strong hierarchy
- **Interactive Storytelling**: Each section reveals capabilities through engagement

## Color Palette

### Dark Mode (Primary)
- **Background**: 11 15% 8% (Deep space blue-black #0b0f14)
- **Surface**: 215 20% 12% (Elevated panels)
- **Primary Accent**: 258 85% 58% (#7C3AED - Electric purple)
- **Text Primary**: 0 0% 98% (Near white)
- **Text Secondary**: 0 0% 70% (Muted gray)
- **Success/Active**: 142 76% 56% (Emerald for status indicators)
- **Glow Effects**: 258 85% 58% with reduced opacity for hover states

## Typography

### Font Families
- **Primary**: Inter or Satoshi (modern, geometric sans-serif)
- **Monospace**: JetBrains Mono for code terminal sections

### Type Scale
- **Hero Headline**: 4xl to 6xl (72-96px desktop), bold weight
- **Section Headers**: 3xl to 4xl (48-60px), semibold
- **Subheadings**: xl to 2xl (24-36px), medium
- **Body Text**: base to lg (16-20px), regular
- **Captions**: sm (14px), regular

## Layout System

### Spacing Primitives
Primary units: 2, 4, 8, 12, 16, 20, 24, 32 (Tailwind scale)
- **Section Padding**: py-20 to py-32 desktop, py-12 mobile
- **Component Gaps**: gap-8 to gap-12 for grids
- **Card Padding**: p-6 to p-8
- **Container Max Width**: max-w-7xl with px-6 side padding

### Grid Systems
- **Projects Grid**: 1 column mobile, 2 columns tablet, 3 columns desktop
- **Skills Orbit**: Circular layout with radial positioning
- **Timeline**: Single vertical column with alternating side content

## Component Library

### Hero Section
- **Terminal Window**: Glassmorphism effect with code syntax highlighting
- **Typewriter Text**: Cycling roles with cursor animation
- **Background**: 3D Spline embed OR parallax particle field
- **CTA Elements**: Primary button (purple glow), secondary links
- **Audio Toggle**: Minimal icon button for AI greeting (off by default)

### Navigation
- **Sticky Header**: Minimal logo + section links, blur backdrop
- **Command Palette**: Overlay with keyboard shortcuts (Ctrl+K trigger)
- **Mobile Menu**: Slide-in drawer with section links

### Project Cards
- **Container**: Dark surface with subtle border, rounded corners
- **Hover State**: Purple glow outline, slight elevation lift
- **Content**: Project name (large), tech stack chips, description, dual CTAs (GitHub + Live)
- **Visual**: Tech stack icons with colored accents

### Skills "Tech Universe"
- **Layout**: Circular orbital paths on dark canvas
- **Planets**: Icon-based skill nodes with labels
- **Interaction**: Orbit pause on hover, skill info popup with glow
- **Animation**: Continuous rotation at varying speeds per orbit

### Timeline (Experience & Education)
- **Structure**: Vertical line with alternating content cards
- **Nodes**: Purple dots at connection points
- **Cards**: Glassmorphism panels with date, title, description
- **Animation**: Staggered fade-in on scroll, line drawing effect

### Contact Section
- **Form Card**: Glassmorphism with blur backdrop, purple accent border
- **Input Fields**: Dark with subtle borders, purple focus states
- **Social Icons**: Outlined circular buttons with hover glow
- **Resume CTA**: Primary button with download icon

### Footer
- **Layout**: Two-column (branding + quick links), centered mobile
- **Content**: Copyright, social links, navigation shortcuts
- **Visual**: Minimal separator line, muted text

## Animations & Interactions

### Page Load
- Staggered section entrance with fade + slide up
- Hero typewriter starts after 500ms delay
- Skills orbit begins rotation immediately

### Scroll Triggers
- Timeline cards appear sequentially as user scrolls
- Project cards animate in with 100ms stagger
- Section headers slide in from left

### Hover States
- Project cards: Scale 1.02, purple glow border, shadow increase
- Buttons: Brightness increase, subtle scale
- Skills planets: Pause orbit, show info popup, glow effect
- Links: Underline slide-in, color shift to purple

### Micro-interactions
- Particle cursor trail following mouse movement (subtle)
- Command palette open/close with scale + fade
- Form inputs expand slightly on focus
- Smooth scroll between sections (not instant jump)

## Images

### Hero Section
**Background Visual**: 3D abstract technological shapes (Spline embed) OR animated particle field showing connected nodes/constellation pattern. Should convey AI/tech sophistication without being literal. Dark background with purple accent highlights on particles/shapes.

### Project Cards
**No individual project images required** - rely on strong typography, tech stack visualization, and glowing card design to create visual interest.

### Profile/About
**Professional headshot**: Square format, high contrast lighting against dark background, positioned in timeline or about section if added. Circular crop with subtle purple border glow.

## Accessibility & Performance

- **Contrast Ratios**: Maintain WCAG AA standards (4.5:1 minimum)
- **Motion**: Respect prefers-reduced-motion for users
- **Focus States**: Clear purple outline on all interactive elements
- **Loading**: Lazy load sections below fold, skeleton screens for projects
- **Performance Target**: Lighthouse score >90

## Unique Differentiators

- **AI Code Terminal**: Live-typing effect in hero showcasing actual code snippets
- **Orbital Skills Visualization**: Interactive planet system vs. static grid
- **Command Palette Navigation**: Power-user feature for quick jumps
- **Glassmorphism UI**: Modern frosted-glass aesthetic throughout
- **Staggered Animations**: Choreographed entrance sequences per section
- **Purple Glow Language**: Consistent use of accent color for interactive states and emphasis

## Brand Voice
Technical excellence meets creative innovation. Professional but not corporate. Futuristic but approachable. Emphasis on AI/DevOps expertise while showcasing full-stack versatility.
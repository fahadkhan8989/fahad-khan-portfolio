# Modern Portfolio Website

A premium, minimal, glassmorphism-style personal portfolio built with:

- Next.js (App Router) + TypeScript
- Tailwind CSS
- Framer Motion

## Features

- Dark/light mode toggle with `localStorage` persistence
- Smooth section-based navigation with active section highlight
- Custom animated cursor with hover response on interactive elements
- Scroll reveal animations and subtle motion interactions
- Responsive layout for mobile, tablet, and desktop
- Reusable component architecture and centralized content data
- SEO-ready metadata and accessible semantic sections

## Project Structure

```txt
src/
  app/
    globals.css
    layout.tsx
    page.tsx
  components/
    custom-cursor.tsx
    portfolio-page.tsx
    section-wrapper.tsx
    theme-provider.tsx
    theme-toggle.tsx
  data/
    portfolio-data.ts
```

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Customize Content

Update `src/data/portfolio-data.ts` to replace:

- hero text
- about summary
- skills
- projects
- experience
- contact links

This keeps all portfolio content editable from one file without touching UI components.

## Build & Lint

```bash
npm run lint
npm run build
```

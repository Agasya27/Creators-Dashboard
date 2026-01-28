# Agasya's Creator Dashboard

Streamlined creator analytics dashboard inspired by modern SaaS tooling, helping YouTube channels monitor performance, manage content, and stay on top of community engagement.

![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=000000)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=ffffff)
![Tailwind%20CSS](https://img.shields.io/badge/Tailwind%20CSS-3-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=ffffff)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=for-the-badge&logo=vite&logoColor=ffffff)

## Table of Contents
- [About the Project](#about-the-project)
- [Key Features](#key-features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Design System](#design-system)
- [Responsive Design](#responsive-design)
- [Core Pages and Features](#core-pages-and-features)
- [Performance and Accessibility](#performance-and-accessibility)

## About the Project
- Purpose-built YouTube creator dashboard concept tailored for channel managers.
- Delivers a clean, professional experience inspired by YouTube Studio and Stripe.
- Prioritizes high-density information architecture without sacrificing clarity.

## Key Features
- Overview dashboard with metric cards, video grid, and global search.
- Content management with sorting, filtering, and adaptive table or card layouts.
- Channel analytics covering Overview, Content, Audience, and Revenue via Recharts.
- Comment moderation including status filters, search, and inline replies.
- Subtitle workflows that track translation progress across multiple locales.
- Earnings dashboard featuring revenue insights and an income privacy toggle.
- Multi-step upload modal with drag-and-drop support and step wizard (Upload → Details → Elements → Visibility).

## Technology Stack
- Framework: React 18 with TypeScript.
- Build tool: Vite.
- Styling: Tailwind CSS with custom HSL-based design tokens.
- UI components: shadcn/ui built on Radix primitives.
- Charts: Recharts.
- Routing: React Router DOM v6.
- State management: React Query paired with local state.
- Icons: Lucide React.

## Project Structure
```
src/
├── assets/           # Static images (thumbnails, avatars)
├── components/
│   ├── analytics/    # Chart and analytics components
│   ├── dashboard/    # MetricCard, VideoCard
│   ├── layout/       # MainLayout, Sidebar, Header
│   ├── ui/           # shadcn/ui components
│   └── upload/       # UploadModal
├── data/             # Centralized mock data
├── hooks/            # Custom hooks (useCountUp, useMobile)
├── pages/            # Route pages (Dashboard, Content, Analytics, etc.)
└── lib/              # Utility functions
```

## Design System
- Light theme featuring off-white surfaces (#fafafa) and crisp white cards.
- Inter typeface applied across the interface.
- 6px (0.375rem) component border radius for a cohesive feel.
- HSL-driven CSS variables enabling straightforward theming.
- High-density layout anchored by a 56px collapsible sidebar.

## Responsive Design
- Desktop-first approach with breakpoints at xs (480px), sm (640px), md (768px), lg (1024px), and xl (1280px).
- Responsive tables collapse into mobile-friendly cards on smaller screens.
- Sidebar collapses and overlays the main content on mobile devices.

## Core Pages and Features
| Route | Description |
| --- | --- |
| / (Dashboard) | Overview with KPIs, video performance grid, and search. |
| /content | Video management with sorting and filtering. |
| /analytics | Channel analytics across four tabs. |
| /comments | Comment moderation center. |
| /subtitles | Caption translation and progress tracking. |
| /earn | Revenue tracking interface with privacy mode. |

## Performance and Accessibility
- Strategic use of React.memo, useMemo, and useCallback to limit re-renders.
- Semantic HTML with ARIA labeling for screen reader support.
- Keyboard navigation paths reinforced across interactive components.
- Lazy loading applied to media-heavy assets.
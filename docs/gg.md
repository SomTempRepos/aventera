## Aventera Website — AI Implementation Prompt

### Objective

Build a premium, responsive, production-ready marketing website for **Aventera** that clearly communicates its services, builds trust, and drives inquiries. The architecture must be scalable, maintainable, accessible, SEO-friendly, and performant.

---

## Tech Stack

* Vite
* React 19 + TypeScript
* React Router
* Radix Themes & Radix Icons
* Centralized CSS (CSS Variables)
* Google Fonts: **Fraunces** (headings) & **Inter** (body/UI)

---

## Routes

* `/` → Homepage
* `/services/:slug` → Dynamic service pages
* `*` → Custom 404

Do **not** create `/about`; About remains a homepage section. Unknown service slugs must render the 404 page.

---

## Navigation

Homepage sections:

* Services
* Process
* About
* Contact

Behavior:

* On homepage → smooth scroll to section.
* On other pages → navigate to `/#section`.

---

## Design Direction

Style should feel:

* Premium
* Editorial
* Modern
* Calm
* Trustworthy

Avoid generic corporate styling, excessive gradients, flashy animations, or stock-looking layouts.

### Brand

* Fraunces → headings
* Inter → UI/body
* Palette: Charcoal + Warm Neutral + Gold Accent

Use gold sparingly for CTAs, active states, borders, focus, and subtle highlights.

---

## Design System

Create reusable tokens for:

* Colors
* Typography
* Spacing
* Layout widths
* Border radius
* Shadows
* Breakpoints
* Motion & transitions

Everything should use CSS variables.

---

## Motion

Keep animations subtle:

* Hero slow zoom/pan
* Header transparency transition
* Card hover lift
* Border transitions
* Scroll indicator

Respect `prefers-reduced-motion`.

---

## Global Components

Create reusable:

* AppShell
* Header
* Footer
* MobileNav
* Container
* Section Wrapper

Include router, theme provider, scroll restoration, global typography, and shared layouts.

---

## Header

Desktop:

* Logo
* Navigation
* Reach Out CTA

Homepage:

* Transparent over hero
* Transitions into blurred charcoal header on scroll

Inner pages:

* Solid header

Mobile:

* Accessible hamburger menu
* Reach Out CTA

---

## Homepage Sections

Order:

1. Hero
2. Services
3. Process
4. Trust/Why Aventera
5. About
6. Contact CTA
7. Footer

### Hero

* Logo
* Positioning statement
* Primary CTA
* Optional secondary CTA
* Scroll indicator
* Nearly full viewport
* Optimized responsive imagery with accessible contrast

### Services

Launch with **3–5 services**.

Each card:

* Icon
* Title
* Short description
* Fully clickable

Hover:

* Lift
* Gold border
* Small arrow animation

Responsive:

* 3 / 2 / 1 columns

All content must come from a centralized `services.ts` data source containing:
`slug, title, shortDescription, overview, included, process, outcomes, image/icon, CTA`.

### Process

Simple 3-step workflow shown horizontally on desktop and vertically on mobile.

### Trust

Only include verified metrics/testimonials/logos. Otherwise replace with a "Why Aventera" or principles section.

### About

Concise overview covering mission, audience, philosophy, and differentiator.

### Contact

Dark, high-contrast CTA section using `mailto:` initially, extensible to forms or booking links.

### Footer

Logo, navigation, contact, socials (if active), copyright, optional legal links.

---

## Implementation Phases

1. Foundation (routing, theme, layout, tokens)
2. Homepage
3. Service template
4. Responsive polish & accessibility
5. SEO, optimization, QA, deployment

---

## Acceptance Criteria

The final website must be:

* Production-ready
* Fully responsive
* Component-driven
* Data-driven (no duplicated content)
* Accessible
* SEO-ready
* Fast
* Easily extensible
* Visually premium and editorial
* Clean, scalable, maintainable architecture with reusable components and centralized content.

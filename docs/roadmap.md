# Website Build Plan — Aventera

## 1. Project Goal

Build a polished, responsive marketing website for Aventera that communicates the brand’s positioning, presents a focused set of services, establishes trust, and creates a clear path for prospects to make contact.

The initial release will include:

- A scrollable homepage at `/`
- Individual service detail pages at `/services/:slug`
- A custom 404 page
- About and contact as homepage sections, rather than separate pages
- A reusable design and content system that can grow later without redesigning the site structure

---

# 2. Information Architecture

## Routes

| Route | Purpose | Status |
|---|---|---|
| `/` | Main marketing homepage with all core sections | Launch requirement |
| `/services/:slug` | Individual service detail page | Launch requirement |
| `/about` | Not built initially; About remains a homepage section | Future option |
| `*` | Custom 404 / not found page | Launch requirement |

## Homepage anchor navigation

The primary navigation should support smooth scrolling to homepage sections:

- `#services`
- `#process`
- `#about`
- `#contact`

When a user is already on the homepage, these links smoothly scroll to their section.

When a user is on a service detail page, these links should return them to the homepage with the appropriate anchor target, for example:

- `/ #services`
- `/ #about`
- `/ #contact`

This keeps the navigation intuitive across all routes.

---

# 3. Brand and Visual Direction

## Core visual approach

The design should feel:

- Premium but not overly corporate
- Editorial, intentional, and calm
- Modern with restrained movement
- Trusted and considered rather than loud or sales-heavy

## Existing visual ingredients

Use the current direction consistently:

- **Fonts**
  - Fraunces for editorial headings and high-impact statements
  - Inter for body content, navigation, buttons, labels, and UI text

- **Accent**
  - Gold accent from the existing coming-soon page
  - Use sparingly for CTA buttons, active states, decorative lines, focus elements, and selected hover states

- **Base palette**
  - Dark/charcoal base for hero, navigation-on-scroll, footer, and potentially CTA sections
  - Light warm-neutral surfaces for readable content areas
  - Gold as the action/accent color
  - Avoid excessive gradients or decoration that weakens the brand’s premium feel

## Design system direction

Establish a small set of reusable visual rules before implementing sections:

### Typography scale
Define consistent sizes for:

- Eyebrow labels
- Large desktop hero headline
- Section headings
- Card/service titles
- Body copy
- Small utility text
- Button text

Typography should scale responsively, especially on mobile, without causing oversized multi-line headings.

### Layout system
Define:

- Global max content width
- Desktop, tablet, and mobile horizontal gutters
- Standard section vertical spacing
- Card gaps
- Border radii
- Standard shadow and hover elevation values
- Gold accent border treatment

### Motion system
Keep movement limited and purposeful:

- Hero image slow zoom/pan, if static imagery is used
- Scroll cue subtle drift animation
- Service tile lift and border transition on hover
- Navigation transition from transparent to solid
- Minimal page-entry transitions if desired
- Respect `prefers-reduced-motion` for users who disable animation

---

# 4. Site Structure and Components

## Global components

These should be designed as reusable site-wide elements.

### 4.1 Application shell
Responsible for:

- Radix Theme wrapper and global theme configuration
- Shared font and base styling
- Router setup
- Scroll restoration behavior between routes
- Shared header and footer rendering
- Global page background and content structure

### 4.2 Header / top bar

#### Desktop layout
- Aventera logo at left
- Nav links center or aligned toward right:
  - Services
  - About
  - Contact
- “Reach out” gold pill CTA at far right

#### Hero behavior
On the homepage at the top of the page:

- Header overlays the hero
- Background remains transparent
- Text uses a high-contrast treatment against the hero image
- Logo and navigation should remain readable across the chosen image

After the user scrolls past a defined hero threshold:

- Header receives a dark or charcoal translucent background
- Add subtle backdrop blur
- Add a thin bottom border/hairline
- Preserve a compact, premium appearance
- Transition should be smooth but not distracting

#### Inner-page behavior
On service pages and 404 pages:

- Use the solid header state by default
- Do not rely on imagery behind the header for readability

#### Mobile layout
- Logo remains visible
- Keep “Reach out” CTA visible if space permits
- Navigation links collapse into a hamburger/menu trigger
- Open menu should be fully keyboard accessible
- Mobile menu should include:
  - Services
  - About
  - Contact
  - Reach out CTA
- Use Radix’s accessible primitives where suitable for the mobile menu/dialog behavior

---

# 5. Homepage Plan

## 5.1 Hero section

### Objective
Immediately explain what Aventera does, establish visual credibility, and encourage the visitor to continue exploring.

### Content
- Aventera logo or brand mark
- One concise positioning statement beneath it
- Optional supporting sentence if needed, but avoid crowding the hero
- Primary CTA:
  - “Reach out”
  - Or “Start a conversation”
- Optional secondary action:
  - “Explore services”
- Scroll-down cue with a chevron or arrow

### Suggested content structure
1. Brand mark/logo
2. Positioning statement
3. Supporting action(s)
4. Scroll indicator

### Background treatment
Preferred order:

1. High-quality original static image with subtle Ken Burns movement
2. High-quality still frame from original footage
3. Video background only if it authentically represents Aventera

Avoid generic stock video. It can undermine trust more than a strong static image.

### Functional behavior
- Hero should fill most or all of the initial viewport
- Scroll cue scrolls visitors to Services when clicked
- Text contrast must remain accessible over the image
- Apply a dark overlay, gradient, or vignette as needed to protect readability
- Hero image should have an optimized mobile crop; do not assume the desktop image will work on phones

---

## 5.2 Services section

### Objective
Present Aventera’s primary offerings in a scannable way and guide visitors to service detail pages.

### Recommended service count
Launch with **3–5 services**.

More than five services will likely make the homepage feel operational rather than strategic. If additional offerings exist, group them into broader service categories.

### Section content
- Eyebrow label, such as “What we do”
- Clear section title
- Short introductory paragraph if needed
- Service tile grid

### Service tile content
Each tile should include:

- Icon, number, or understated visual marker
- Service name
- One-sentence description
- Optional “Explore service” label with directional arrow
- Entire tile should be clickable

### Hover and focus behavior
- Slight upward lift
- Gold accent border or line
- Arrow moves slightly
- Shadow subtly increases
- Keyboard focus state clearly visible
- Keep interactions restrained; no dramatic card movement

### Layout
- Desktop: 3-column grid for three or six items; potentially 2-column layout for four or five
- Tablet: 2-column grid
- Mobile: 1-column stack

### Data approach
Services should be managed through a central content/data structure rather than hardcoded separately in every component. Each service should contain:

- Slug
- Title
- Short description
- Full overview
- What’s included
- Process steps
- Outcomes
- Optional image or icon reference
- CTA copy

This ensures the service tile and corresponding service page always remain consistent.

---

## 5.3 Process / How It Works section

### Objective
Explain how Aventera works in a simple sequence and reduce uncertainty for prospective clients.

### Placement
Place after Services and before About/Trust.

### Recommended format
A three-step sequence:

1. Discover
2. Manage
3. Grow

These are placeholders and should be replaced with Aventera’s actual process language.

### Section content
- Small eyebrow label, such as “Our approach”
- Section heading
- Three numbered stages
- Brief explanation beneath each stage
- Optional connecting line on desktop

### Design behavior
- Numbered markers are appropriate here because the content represents a genuine sequence
- Desktop may use a horizontal flow
- Mobile should stack vertically without losing the sequence
- Keep descriptions concise and outcome-led

---

## 5.4 Trust / Proof section

### Objective
Provide credibility and visual substance without relying on client logos if those are not available yet.

### Launch decision
Only include this section if the numbers are real, meaningful, and can be responsibly presented.

### Possible metrics
Examples only:

- Portfolios managed
- Campaigns launched
- Combined years of experience
- Markets supported
- Assets under management, if relevant and appropriate
- Average client retention, if validated

### If real statistics are not ready
Do not use placeholders or inflated metrics. Instead, replace this section temporarily with one of the following:

- A short principles section
- A featured insight/statement
- A founder-led credibility note
- A concise “Why Aventera” block

### Future expansion
This section can later support:

- Client logos
- Testimonials
- Case study previews
- Certifications/associations
- Media mentions

---

## 5.5 About section

### Objective
Give a concise explanation of who Aventera is, what it believes, and why it exists.

### Content length
Keep the initial version short:

- 2–3 focused paragraphs
- One strong headline
- Optional supporting visual, portrait, team image, or textured brand image
- Optional link is not necessary while About remains on the homepage

### Content direction
Focus on:

- Who Aventera serves
- The problem it solves
- Its working philosophy
- What differentiates its approach

Avoid a long company history unless that history is central to trust and positioning.

### Future route criteria
Create `/about` only when there is enough substantial material, such as:

- Founder/team profiles
- Company history
- Mission and values detail
- Culture
- Geographic presence
- Careers
- Press/media
- Extended credibility content

---

## 5.6 Contact / CTA section

### Objective
Create a distinct final conversion moment rather than burying contact details inside the About section.

### Visual treatment
Give this section stronger contrast and visual weight, such as:

- Dark background
- High-impact editorial heading
- Gold CTA button
- Spacious layout
- Optional subtle background texture/image

### Content
- Short invitation to connect
- Direct contact email
- Primary “Reach out” CTA
- Optional scheduling CTA later, such as “Book a call”
- Optional expected response-time note

### Recommended launch CTA behavior
The “Reach out” button can initially:

- Open an email client using a `mailto:` link, or
- Link to a simple contact form section/modal if a form is added

For a first release, direct email is simplest and avoids form-spam concerns. A proper form can be added when inbox workflow, spam protection, and privacy requirements are ready.

---

## 5.7 Footer

### Objective
Provide standard navigation and contact details without competing with the main CTA.

### Content
- Logo mark or wordmark
- Navigation links
- Contact email
- Social links, only if actively maintained
- Copyright
- Optional legal links:
  - Privacy policy
  - Terms
  - Cookie policy, if required by tracking tools or region

### Design
- Quiet, compact, and clear
- Dark or neutral treatment consistent with the overall site
- Ensure adequate contrast and mobile spacing

---

# 6. Service Detail Page Template

Each `/services/:slug` page should use one shared template populated by service-specific content.

## Page structure

### 6.1 Service hero strip
- Service category label or number
- Service title
- Short, direct service overview
- Optional service image or abstract visual
- CTA: “Reach out” or “Discuss this service”
- Breadcrumb or back-to-services link if useful

### 6.2 What’s included
Use a clean list or split layout for deliverables/capabilities.

Possible format:

- Section heading: “What’s included”
- 3–6 capability items
- Each item has a short title and explanation
- Avoid vague feature lists; describe practical value

### 6.3 Process
Explain the working model for this service.

- 3–4 stages
- Clear sequence
- Focus on client experience and outputs
- May reuse the visual language of the homepage Process section

### 6.4 Outcomes / value
Focus on what clients gain.

Examples of categories:

- Better visibility
- Stronger positioning
- Operational clarity
- Consistent management
- Measurable marketing performance

This should not make unsubstantiated performance guarantees.

### 6.5 Relevant CTA
End every service page with a conversion section.

Examples:

- “Looking for support with [service name]?”
- “Let’s discuss your portfolio.”
- “Reach out to explore how Aventera can help.”

CTA should link to the homepage Contact section or open the chosen contact flow.

### 6.6 Related services
Optional for launch, but recommended if there are four or more services.

- Show 2–3 related service cards
- Help visitors continue exploring rather than exiting after one page

---

# 7. 404 Page

## Purpose
Provide a helpful recovery path if a visitor lands on an invalid URL.

## Content
- Clear message: “Page not found”
- Brief friendly explanation
- Button back to homepage
- Optional link to Services
- Use the same visual system as the rest of the site

Avoid a generic browser-style error page. It should still feel branded and intentional.

---

# 8. Technical Architecture

## Core stack

- Vite
- React 19
- TypeScript
- React Router
- Radix Themes
- Radix Icons
- Central CSS file(s)
- Google Fonts: Fraunces and Inter

## Routing plan

Configure routes for:

- Homepage
- Dynamic service detail pages using slug-based lookup
- Catch-all 404 page

The service route should validate the slug against the services data source. If a slug is unknown, render the custom 404 page rather than an incomplete service template.

## Component organization

Suggested conceptual organization:

### Layout components
- Site shell
- Header
- Mobile navigation
- Footer
- Section wrapper
- Container

### Homepage section components
- Hero
- Services grid
- Process strip
- Trust/proof strip
- About
- Contact CTA

### Service components
- Service hero
- Included items list
- Process steps
- Outcomes section
- Related services
- Service CTA

### Reusable UI components
- Primary CTA button
- Secondary/text link
- Section heading
- Service card
- Scroll cue
- Stat item
- Arrow link
- Icon wrapper

### Content/data
- Service definitions
- Nav definitions
- Social/contact details
- Site metadata
- Optional statistics
- Global brand copy

---

# 9. Styling Strategy

## Central CSS approach

Use a central stylesheet structure with clearly grouped layers:

1. Font imports and base reset
2. CSS custom properties/tokens
3. Global typography
4. Layout utilities
5. Shared UI elements
6. Section-level styling
7. Page-level styling
8. Responsive breakpoints
9. Motion and reduced-motion rules

Radix Themes can provide accessible baseline UI tokens and primitives, while the central CSS should control the website’s brand-specific layout and art direction.

## Important styling principles

- Avoid building every element from library defaults; the site should feel custom to Aventera.
- Use Radix for reliable theme behavior and accessible UI patterns.
- Use CSS variables for colors, spacing, radii, shadows, and transitions.
- Avoid deeply nested or overly component-specific CSS that becomes difficult to maintain.
- Keep desktop and mobile design intentional rather than treating mobile as a compressed desktop layout.

---

# 10. Responsive Design Plan

## Desktop
- Full-width hero with overlay navigation
- Multi-column services grid
- Horizontal process strip
- Spacious editorial section spacing
- Contact section with strong visual hierarchy

## Tablet
- Header spacing adapts before mobile breakpoint
- Services use two columns where appropriate
- Large text scales down to avoid awkward wrapping
- Process can remain horizontal if readable, otherwise stack

## Mobile
- Compact header with menu trigger
- Visible Reach Out CTA if feasible
- Single-column service cards
- Stacked process steps
- Larger tap targets
- Hero content positioned for image crop/readability
- Avoid overly tall content blocks caused by large typography
- Ensure all interactive elements have comfortable spacing

---

# 11. Accessibility Requirements

Accessibility should be considered during implementation rather than added at the end.

## Requirements

- Semantic landmarks: header, navigation, main, sections, footer
- One clear H1 per page
- Logical heading hierarchy
- Visible keyboard focus states
- All interactive cards and buttons keyboard accessible
- Accessible mobile menu with focus management
- Meaningful image alt text; decorative images should not add noise to screen readers
- Sufficient color contrast, especially gold text/buttons on dark backgrounds
- Avoid relying only on color to communicate hover/active state
- Respect reduced motion settings
- Ensure CTA buttons and links have clear labels
- Avoid auto-playing video with sound; any video background must remain muted and nonessential

---

# 12. SEO and Metadata Plan

## Homepage
Define:

- Page title
- Meta description
- Open Graph title, description, and image
- Canonical URL
- Favicon and social sharing image

## Service pages
Each service should have unique:

- Page title
- Meta description
- Open Graph metadata
- Canonical URL
- Main heading and relevant on-page copy

## Structured data
Consider adding later, once business details are finalized:

- Organization schema
- Local business schema, if Aventera operates from a specific location and serves local clients
- Service schema if the content is sufficiently detailed
- Social profile links

## Content quality
Avoid thin service pages. Each service page should contain enough useful original content to be meaningful for both users and search engines.

---

# 13. Performance Plan

## Image handling
- Use optimized, appropriately sized hero images
- Provide responsive image variants where possible
- Compress images without visible quality loss
- Avoid loading large background video by default
- Lazy-load below-the-fold visuals
- Ensure the logo is lightweight and sharp

## Front-end performance
- Keep dependencies minimal
- Use Radix Icons rather than introducing a larger icon library
- Avoid unnecessary animation libraries unless the project genuinely needs them
- Avoid heavy carousels and autoplay content
- Keep third-party embeds limited, especially scheduling tools, maps, and social widgets

## Performance target
Aim for a fast first load, especially on mobile networks. The hero image and header should be the primary initial-load priorities.

---

# 14. Content Preparation Checklist

Before final implementation, prepare the following.

## Brand assets
- Primary logo, preferably SVG
- Logo mark variation, if available
- Light and dark logo versions if needed
- Favicon
- Social sharing image
- Brand photography or approved hero imagery
- Any approved iconography or visual assets

## Homepage copy
- Final positioning statement
- Hero CTA labels
- 3–5 service names and summaries
- Process step names and descriptions
- About copy
- Contact CTA copy
- Official contact email
- Social links, if active
- Verified trust metrics, if any

## Service page copy, per service
- Service title
- Short overview
- “What’s included” items
- Process steps
- Outcome statements
- Relevant image/visual, if applicable
- Optional related services

## Legal/business information
- Registered business name, if needed in footer/legal pages
- Copyright format
- Privacy policy decision
- Cookie/tracking tool decision
- Location/service-area details, if relevant

---

# 15. Implementation Phases

## Phase 1 — Foundation
1. Confirm brand content and service list.
2. Define visual tokens: color, type, spacing, buttons, cards, breakpoints.
3. Set up routing.
4. Set up shared application layout.
5. Build header, mobile navigation, footer, and reusable CTA components.
6. Establish metadata approach and 404 route.

**Outcome:** A stable site framework ready for page construction.

---

## Phase 2 — Homepage Structure
1. Build Hero section.
2. Build Services grid using central service data.
3. Build Process section.
4. Build About section.
5. Build Contact/CTA section.
6. Add Footer.
7. Implement in-page smooth scrolling and active navigation behavior.

**Outcome:** Complete homepage structure and primary conversion path.

---

## Phase 3 — Service Page Template
1. Build one service detail page fully with finalized content.
2. Review spacing, content hierarchy, CTAs, and mobile behavior.
3. Convert the design into a reusable template.
4. Populate remaining service pages from the shared service data.
5. Add related services if desired.

**Outcome:** Consistent and scalable service detail experience.

---

## Phase 4 — Polish and Responsive QA
1. Implement header scroll transition.
2. Add hover, focus, and reduced-motion states.
3. Finalize tablet/mobile layouts.
4. Test hero image crops and text contrast.
5. Test all navigation and CTA paths.
6. Test 404 handling.
7. Review content consistency and typography wrapping.

**Outcome:** A refined, responsive production-ready interface.

---

## Phase 5 — Launch Readiness
1. Add final metadata and social sharing assets.
2. Optimize all imagery.
3. Run accessibility checks.
4. Test on modern desktop and mobile browsers.
5. Confirm all external links, email links, and social profiles.
6. Configure hosting, domain, redirects, and analytics if required.
7. Perform final content proofread.

**Outcome:** Site ready for deployment.

---

# 16. Testing Checklist

## Functional
- All header links work from every route
- Homepage anchor links scroll correctly
- Service tiles open the correct detail pages
- Unknown service slug displays 404
- Reach Out CTA works in header, hero, service pages, and contact section
- Mobile navigation opens, closes, and remains accessible
- Footer links work correctly

## Responsive
- Header works at small widths
- Hero image does not obscure text
- Service cards stack correctly
- CTA buttons remain tappable
- Text does not overflow or create awkward single-word lines
- No horizontal page scrolling on mobile

## Accessibility
- Keyboard navigation works across all interactive elements
- Focus indicators are visible
- Menu focus is managed correctly
- Contrast is acceptable
- Headings are structured properly
- Reduced-motion preference is respected

## Content and SEO
- Every page has a unique title and description
- Service slugs are clean and readable
- Images have suitable alt text
- No placeholder copy remains
- Contact information is accurate

---


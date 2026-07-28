# Aventera — New Website Plan

## Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Build Tool | **Vite** | Fast, simple setup |
| Framework | **React 19** | Component-driven |
| Language | **TypeScript** | Type safety |
| Routing | **React Router v7** | Simple route handling |
| Styling | **Tailwind CSS v4** | Utility-first, fast to build, great UI control |
| UI Components | **shadcn/ui** | Pre-built, customizable, clean components |
| Icons | **Lucide React** | Consistent, lightweight icon set |
| Animations | **Motion (Framer Motion)** | Smooth, production-grade animations |
| Fonts | **Google Fonts** — Fraunces + Inter | Editorial headings + clean body |

---

## Pages / Routes

| Route | Page |
|---|---|
| `/` | Homepage (all sections) |
| `/services/:slug` | Dynamic Service Detail Page |
| `*` | 404 Page |

---

## Homepage Sections

1. **Hero**
2. **Services**
3. **Process**
4. **Why Aventera**
5. **About**
6. **Contact CTA**
7. **Footer**

---

# Aventera — Theming Plan

## Color Palette

| Token | Name | Hex | Usage |
|---|---|---|---|
| `--color-bg` | Deep Charcoal | `#0F0F0F` | Page background |
| `--color-surface` | Elevated Surface | `#1A1A1A` | Cards, sections |
| `--color-surface-2` | Subtle Surface | `#222222` | Hover states, borders |
| `--color-gold` | Gold Accent | `#C9A84C` | CTAs, highlights, active |
| `--color-gold-muted` | Muted Gold | `#C9A84C26` | Subtle backgrounds, badges |
| `--color-text-primary` | Off White | `#F0EDE6` | Headings, primary text |
| `--color-text-secondary` | Warm Grey | `#A09A90` | Body, descriptions |
| `--color-border` | Subtle Border | `#2A2A2A` | Card borders, dividers |
| `--color-border-gold` | Gold Border | `#C9A84C60` | Hover borders, focus |

> **Dark-first design.** Feels premium, editorial, and modern without being harsh.

---

## Typography

```
Headings  →  Fraunces  (serif, editorial weight)
Body/UI   →  Inter     (clean, readable)
```

| Scale | Font | Size | Weight | Usage |
|---|---|---|---|---|
| `display` | Fraunces | `64–80px` | 600 | Hero headline |
| `h1` | Fraunces | `48–56px` | 600 | Page titles |
| `h2` | Fraunces | `36–42px` | 500 | Section titles |
| `h3` | Fraunces | `24–28px` | 500 | Card titles |
| `body-lg` | Inter | `18px` | 400 | Lead paragraphs |
| `body` | Inter | `16px` | 400 | General body |
| `small` | Inter | `14px` | 400 | Captions, meta |
| `label` | Inter | `12px` | 500 | Tags, badges, labels |

> Letter spacing on headings: slightly loose `+0.01em`
> Line height on body: `1.7` for readability

---

## Spacing System

Using Tailwind's default scale, key values:

| Token | Value | Usage |
|---|---|---|
| `sm` | `16px` | Inner padding |
| `md` | `32px` | Component gaps |
| `lg` | `64px` | Section padding |
| `xl` | `96px` | Large section padding |
| `2xl` | `128px` | Hero spacing |

---

## Border Radius

| Token | Value | Usage |
|---|---|---|
| `sm` | `4px` | Badges, tags |
| `md` | `8px` | Buttons |
| `lg` | `12px` | Cards |
| `xl` | `16px` | Large surfaces |

> Keep it subtle — avoid pill shapes everywhere. Square-leaning feels more editorial.

---

## Shadows

```css
--shadow-card  : 0 1px 3px rgba(0,0,0,0.4), 0 4px 16px rgba(0,0,0,0.3);
--shadow-gold  : 0 0 0 1px #C9A84C60;
--shadow-hover : 0 8px 32px rgba(0,0,0,0.5);
```

---

## Motion Tokens

```css
--duration-fast    : 150ms;
--duration-base    : 250ms;
--duration-slow    : 400ms;
--ease-out         : cubic-bezier(0.16, 1, 0.3, 1);
--ease-in-out      : cubic-bezier(0.4, 0, 0.2, 1);
```

> All animations respect `prefers-reduced-motion`

---

## Design Feel Summary

```
Dark background    →  premium, focused
Gold accents       →  used sparingly, never overdone  
Serif headings     →  editorial, trustworthy
Generous spacing   →  calm, confident
Subtle motion      →  polished, not flashy
```

---

## Visual Mood Reference Points

- Think **high-end agency** meets **editorial magazine**
- Clean sections with **strong typographic hierarchy**
- Gold only appears on **CTAs, hover borders, and key highlights**
- No harsh whites — everything uses **warm off-white tones**

---


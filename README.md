# HA&U Website

The official website for **HA&U** — a creative studio in Bengaluru specializing in branding, websites, UI/UX, content, and digital marketing.

> Built strictly in accordance with the [**HA&U Brand Guide**](../HA&U%20Brand%20Guide/README.md).

---

## Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router, Server-Side Rendering / Static Prerendering)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) with Turbopack engine
- **Typography**: Self-hosted `@fontsource-variable/archivo`, `@fontsource/instrument-serif`, `@fontsource/ibm-plex-mono`
- **Animations**: [Framer Motion](https://www.framer.com/motion/) with `prefers-reduced-motion` fallbacks
- **Package Manager**: [pnpm](https://pnpm.io/)

---

## Quick Start

```bash
# 1. Install dependencies
pnpm install

# 2. Run local development server
pnpm dev

# 3. Type check & build for production
pnpm build

# 4. Preview production build locally
pnpm start
```

Visit [http://localhost:3000](http://localhost:3000) to view the site.

---

## Project Structure & Architecture

The project is structured with strict separation of concerns so any developer can maintain and extend it cleanly:

```text
hau-website/
├── src/
│   ├── app/
│   │   ├── globals.css         # Source of truth for all CSS design tokens & typography scale
│   │   ├── layout.tsx          # Root layout, metadata, self-hosted fonts
│   │   └── page.tsx            # Main landing page assembling sections in rhythm
│   ├── components/
│   │   ├── layout/             # Global layout shell
│   │   │   ├── Navbar.tsx      # Floating pill navigation with blur & scroll reveal
│   │   │   └── Footer.tsx      # Dark ink footer with copyright and navigation
│   │   ├── sections/           # Modular page sections (1 file per section)
│   │   │   ├── Hero.tsx        # Wordmark with cursor weight/width swell & drafting grid
│   │   │   ├── Marquee.tsx     # Infinite service ticker with pause-on-hover
│   │   │   ├── Services.tsx    # Services container & headline
│   │   │   ├── WhoWeAre.tsx    # Studio manifesto statement
│   │   │   ├── HowWeWork.tsx   # 3-step process cards on dark ground
│   │   │   ├── WhyHau.tsx      # 4 differentiator cards with alternating icon badges
│   │   │   └── GetAQuote.tsx   # Contact form with interactive service chips
│   │   ├── services/           # Service-specific components
│   │   │   ├── CardFan.tsx     # Scroll-linked fanned card animation on desktop
│   │   │   └── ServiceCard.tsx # Playing-card shaped service tiles with inline SVGs
│   │   └── ui/                 # Reusable atomic UI components
│   │       ├── Button.tsx      # Magnetic cursor-pull pill buttons with rotating arrow badge
│   │       ├── Container.tsx   # Max-width 1380px container with responsive gutters
│   │       ├── Logo.tsx        # Live typographic wordmark (Archivo 900 + Instrument Serif italic)
│   │       └── SectionLabel.tsx# Accent dot + uppercase mono eyebrow label
│   ├── hooks/                  # Custom reusable hooks
│   │   ├── useMousePosition.ts # Normalised cursor tracking
│   │   ├── useReducedMotion.ts # Accessibility prefers-reduced-motion detection
│   │   └── useScrollProgress.ts# Scroll-bound animation progress
│   ├── lib/                    # Content data & utilities (DO NOT hardcode copy in components!)
│   │   ├── process-data.ts     # How We Work 3-step cards content
│   │   ├── services-data.ts    # 6 service cards copy and tone assignments
│   │   ├── tokens.ts           # Framer motion easing tuples and nav items
│   │   ├── utils.ts            # Class name merger (cn)
│   │   └── why-data.ts         # Why HA&U 4 differentiator cards content
│   └── types/
│       └── index.ts            # TypeScript interfaces
├── next.config.ts
├── package.json
└── tailwind.config.ts
```

---

## Developer Guide: How to Make Changes

### 1. Modifying Text or Adding Services
Content is decoupled from JSX components. To edit copy or add entries:
- **Services**: Edit [`src/lib/services-data.ts`](src/lib/services-data.ts).
- **Process Steps**: Edit [`src/lib/process-data.ts`](src/lib/process-data.ts).
- **Why HA&U Cards**: Edit [`src/lib/why-data.ts`](src/lib/why-data.ts).

### 2. Modifying Design Tokens (Colors, Radii, Spacing)
All design tokens are defined as CSS variables in [`src/app/globals.css`](src/app/globals.css).
- Changing `--accent: #ff5a1f;` automatically updates all orange elements (the ampersand, badges, section dots, focus rings).
- Ground rhythm alternates across sections:
  - `Hero`: `bg-paper` (#ece8df)
  - `Marquee`: `bg-ink` (#121211)
  - `Services`: `bg-paper-2` (#f6f3ec)
  - `Who We Are`: `bg-paper` (#ece8df)
  - `How We Work`: `bg-ink` (`data-theme="dark"`)
  - `Why HA&U`: `bg-paper-2` (#f6f3ec)
  - `Get A Quote`: `bg-ink` (`data-theme="dark"`)
  - `Footer`: `bg-ink`

### 3. Typography Rules
- **Display Headlines**: Archivo Black (weight 900), width 125 (`font-wide`), tracking -0.05em.
- **The Serif Switch**: Conclude headlines with 1-2 words in Instrument Serif italic (`text-serif-accent text-accent`). Never more than one switch per headline.
- **Eyebrow Labels**: IBM Plex Mono (weight 500), 12px, UPPERCASE (`text-label`).
- **Body**: Archivo 400, max width ~560px (`max-w-measure`).

### 4. Animation Guidelines
- All Framer Motion easings use `easings.outSoft`, `easings.snap`, or `easings.spring` from [`src/lib/tokens.ts`](src/lib/tokens.ts).
- Every animation respects `useReducedMotion()` to guarantee full accessibility compliance.

---

## Verification & Testing

Run the automated checks:

```bash
# Typecheck
pnpm tsc --noEmit

# Production Build
pnpm build
```

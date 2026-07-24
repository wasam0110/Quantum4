# Quantum4 — Agency Website

Premium Next.js 15 site for the Quantum4 digital agency.

## Stack

| Layer | Tech |
|---|---|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript 5 |
| Styling | Tailwind CSS v4 |
| Icons | Lucide React |
| Fonts | Syne · DM Sans · Fira Code (Google Fonts) |

## Getting started

```bash
# 1 — install dependencies
npm install

# 2 — run dev server (Turbopack)
npm run dev

# 3 — open in browser
# http://localhost:3000
```

## Project structure

```
quantum4/
├── app/
│   ├── layout.tsx          # Root layout — metadata, fonts, globals.css
│   ├── page.tsx            # Home page (server component)
│   └── globals.css         # Tailwind v4 + full Quantum4 design system
│
├── components/
│   └── quantum/
│       ├── Backdrop.tsx    # Fixed full-viewport gradient/noise background
│       ├── Navbar.tsx      # Scroll-aware fixed nav with pill links   [client]
│       ├── Hero.tsx        # Canvas mesh, robot, parallax, stats      [client]
│       ├── Services.tsx    # 6-card service grid
│       ├── Process.tsx     # Numbered steps + code editor block
│       ├── Team.tsx        # Team member cards
│       ├── WhyUs.tsx       # Feature cards + animated stats
│       ├── Testimonials.tsx# Dual infinite marquee rows
│       ├── Contact.tsx     # Lead-capture form → WhatsApp             [client]
│       ├── Footer.tsx      # Footer columns + copyright
│       ├── Logo.tsx        # Logo mark linking to #top
│       └── Reveal.tsx      # IntersectionObserver fade-up + CountUp   [client]
│
├── lib/
│   └── utils.ts            # cn() class merge helper
│
├── public/
│   ├── hero-robot.png      # 3D robot illustration (Hero background)
│   ├── quantum-logo.png    # Horizontal wordmark
│   └── favicon.ico
│
├── next.config.ts
├── postcss.config.mjs      # @tailwindcss/postcss for Tailwind v4
├── tsconfig.json
└── package.json
```

## Key design tokens

Defined in `app/globals.css` — no separate `tailwind.config.ts` needed with v4.

| Token | Value |
|---|---|
| `--color-q-purple` | `#7c3aed` |
| `--color-q-cyan` | `#06b6d4` |
| `--color-q-gold` | `#f59e0b` |
| `--font-display` | Syne |
| `--font-sans` | DM Sans |

## Custom CSS utilities (Tailwind v4 `@utility`)

| Class | Purpose |
|---|---|
| `btn-primary-q` | Gradient primary button |
| `btn-ghost-q` | Outline ghost button |
| `glass-card` | Glassmorphism card with hover lift |
| `premium-card` | Service card with animated border gradient |
| `gradient-text` | Animated shimmer gradient text |
| `gradient-text-static` | Static gradient text |
| `eyebrow` | Small-caps section label |
| `nav-pill` | Frosted-glass nav pill container |
| `nav-pill-link` | Individual pill nav link |

## Contact form

The form in `Contact.tsx` serialises inputs into a WhatsApp message and opens `wa.me` in a new tab. Update the phone number constant in `components/quantum/Contact.tsx`:

```tsx
window.open(`https://wa.me/97300000000?text=${message}`, "_blank");
//                    ^^^^^^^^^^^^ replace with your WhatsApp number
```

## Deployment

Works with any Node.js host. Recommended: **Vercel**.

```bash
npm run build   # production build
npm run start   # start production server locally
```

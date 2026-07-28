aventera/
├── public/
│   ├── favicon.ico
│   └── og-image.jpg
│
├── src/
│   │
│   ├── assets/                      # Static assets
│   │   ├── fonts/
│   │   └── images/
│   │
│   ├── components/                  # All reusable components
│   │   │
│   │   ├── layout/                  # App-level layout pieces
│   │   │   ├── AppShell.tsx
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── MobileNav.tsx
│   │   │   └── Container.tsx
│   │   │
│   │   ├── sections/                # Homepage sections
│   │   │   ├── Hero.tsx
│   │   │   ├── Services.tsx
│   │   │   ├── Process.tsx
│   │   │   ├── WhyAventera.tsx
│   │   │   ├── About.tsx
│   │   │   └── Contact.tsx
│   │   │
│   │   └── ui/                      # Shared UI primitives
│   │       ├── Button.tsx
│   │       ├── Badge.tsx
│   │       ├── ServiceCard.tsx
│   │       ├── ProcessStep.tsx
│   │       └── SectionHeader.tsx
│   │
│   ├── data/                        # All content lives here
│   │   ├── services.ts              # Service data (slug, title, desc...)
│   │   ├── process.ts               # Process steps data
│   │   ├── navigation.ts            # Nav links
│   │   └── site.ts                  # Site-wide meta (name, email, socials)
│   │
│   ├── pages/                       # Route-level page components
│   │   ├── HomePage.tsx
│   │   ├── ServicePage.tsx
│   │   └── NotFoundPage.tsx
│   │
│   ├── styles/                      # Global styles
│   │   ├── globals.css              # CSS variables + base styles
│   │   └── fonts.css                # Font face declarations
│   │
│   ├── hooks/                       # Custom hooks
│   │   ├── useScrolled.ts           # Header scroll behavior
│   │   └── useScrollToSection.ts    # Smooth scroll logic
│   │
│   ├── lib/                         # Utilities
│   │   └── utils.ts                 # cn() helper + misc utils
│   │
│   ├── router/
│   │   └── index.tsx                # All routes defined here
│   │
│   ├── App.tsx
│   └── main.tsx
│
├── .env
├── index.html
├── tailwind.config.ts
├── tsconfig.json
├── vite.config.ts
└── package.json
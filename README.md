# Nnamdi Uzoigwe — Portfolio

A dark-mode developer portfolio built with **Next.js 15**, **Tailwind CSS**, **Motion**, and **React Icons**.

## Stack
- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Motion** (formerly Framer Motion)
- **React Icons**

## Project Structure

```
nnamdi-portfolio/
├── app/
│   ├── globals.css       # Global styles
│   ├── layout.tsx        # Root layout + fonts + metadata
│   └── page.tsx          # Main page — assembles all sections
│
├── components/
│   ├── Navbar.tsx        # Fixed nav with mobile menu
│   ├── Hero.tsx          # Hero section with CTA + socials
│   ├── Bio.tsx           # About + Experience timeline
│   ├── Stack.tsx         # Tech stack grid with icons
│   ├── ProjectCard.tsx   # Individual project card component
│   ├── Projects.tsx      # Projects section (3-col grid)
│   ├── Contact.tsx       # Contact form + social links
│   └── Footer.tsx        # Footer
│
├── data/
│   └── portfolio.ts      # All content — edit this file to update your info
│
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.ts
```

## Getting Started

```bash
# Install dependencies
npm install

# Run dev server
npm run dev

# Build for production
npm run build
```

Open [http://localhost:3000](http://localhost:3000).

## Customising

All your personal content lives in **`data/portfolio.ts`** — update your name, bio, projects, skills, social links, and experience there. No need to touch the components.

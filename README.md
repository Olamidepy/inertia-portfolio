# Inertia Portfolio

Portfolio website of Opeoluwa Mustapha Olamide, brand and product designer and founder of Inertia Studio, Lagos. It presents selected brand identity, UI/UX and web projects, an about page with experience and tools, and a booking flow for intro calls.

## Stack

- React 19 and TypeScript
- Vite
- Tailwind CSS v4
- React Router
- GSAP with ScrollTrigger, and Lenis for smooth scrolling
- Cal.com inline embed for call bookings

## Getting started

Requirements: Node.js 20 or later.

```bash
npm install
npm run dev
```

The site runs at `http://localhost:5173`.

Other scripts:

| Command | Purpose |
| --- | --- |
| `npm run build` | Type checks and builds the production site into `dist/` |
| `npm run preview` | Serves the production build locally |
| `npm run lint` | Runs the linter |

## Project structure

```
public/                 Static assets: logos, portrait, CV, project imagery
  work/                 Project images, clips and motion layers, one folder per project
src/
  data.ts               All content: profile, projects, services, experience, process, FAQs
  pages/                Home, Work, Case study, About, Intro (booking) and 404
  components/           Navigation, footer, booking panel, project covers and motion pieces
  constructs/           Traced logo construction drawings used in motion grids
  motion.ts             GSAP and smooth scroll setup
  index.css             Theme, typography and animation keyframes
vercel.json             Rewrites so every route loads directly
```

## Editing content

Copy, links and projects live in `src/data.ts`.

Each project chooses one cover type:

- `image`: a single still
- `grid`: an animated tile grid (`MotionGrid`)
- `slides`: a timed slideshow (`Slideshow`)
- `laptop`: a laptop mockup with a page or grid playing on its screen (`LaptopScroll`)

Project files go in `public/work/<project>/` and are referenced by path, for example `/work/lumin/board.jpg`.

The booking calendar uses `profile.calLink` (a Cal.com event path). If it is empty, the site falls back to a built-in request form that sends by email or WhatsApp.

## Deployment

The site is a static build and is deployed on Vercel.

1. Import the repository in Vercel. The framework preset is Vite, the build command is `npm run build` and the output directory is `dist`.
2. Add the custom domain under Project Settings, Domains, and point the DNS records at Vercel as shown there.

Pushes to `main` trigger a new production deployment.

## License

All rights reserved. The code, designs and project imagery belong to Opeoluwa Mustapha Olamide and the respective clients, and may not be reused without permission.

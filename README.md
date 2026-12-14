# Olamide, Brand & Product Designer

Personal portfolio for Opeoluwa Mustapha Olamide, founder of Inertia Studio. Brand identity, product design and web work.

## Stack

React, TypeScript, Vite, Tailwind CSS and React Router. Deployed on Vercel.

## Running locally

```bash
npm install
npm run dev
```

Build for production with `npm run build`.

## Editing content

All copy, projects, services, experience and links live in `src/data.ts`.

To add a cover image for a project, put the file in `public/work/` and set `image: '/work/your-file.jpg'` on that project. Projects without an image show a typographic cover in the project's colours.

To show a Download CV button, add the PDF to `public/` and set `cv` in `profile`.

## Structure

- `src/pages/Home.tsx`: hero intro, selected work, services, about and FAQ
- `src/pages/Work.tsx` and `src/pages/About.tsx`: project list, bio, tools and process
- `src/pages/CaseStudy.tsx`: case study template at `/work/:slug`
- `src/components/Contact.tsx`: project brief that sends by email or WhatsApp
- `vercel.json`: rewrites so case study URLs load directly

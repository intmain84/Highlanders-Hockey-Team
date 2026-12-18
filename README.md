# Mira Highlanders

A website for an ice hockey team from Abu Dhabi. It is one page and it works on mobile and desktop.

Live site: https://highlanders-nine.vercel.app/

## What is on the page

- Hero block with team statistics
- About and mission
- Photo gallery
- Players list with filter by position
- Team staff
- Contact form

## What I used

- Next.js 16 (App Router, static export) and React 19
- TypeScript
- Tailwind CSS 4
- GSAP and Lenis for scroll animations
- Swiper for sliders
- React Hook Form and Radix UI for the form

## How to run

```bash
npm ci
npm run dev
```

Then open http://localhost:3000

To build the static site:

```bash
npm run build
```

The result is in the `out/` folder.

## Notes

- Some players, photos and links are temporary.
- The contact form is not connected to a server yet.

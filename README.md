# The Bamboo Cafe by Anaya

A single-page website for **The Bamboo Cafe by Anaya** — a cozy bamboo-inspired café in Garchuk, Guwahati, with good food, live music, and warm hospitality.

Built with **React 18 + Vite 6 + Tailwind CSS v4**, animated with **GSAP ScrollTrigger** and **Three.js**, and using **Lucide** icons. All cafe content (menu, gallery, reviews, contact details, and links such as Instagram/Zomato/Google Maps) lives in [`src/data/cafeData.js`](src/data/cafeData.js), so text, prices, and links can be updated in one place.

## Local development

```bash
npm install
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # production build into dist/
npm run preview  # preview the production build locally
```

## Deploying on Vercel

This project is Vercel-ready (Vite framework detection + SPA rewrite in `vercel.json`); no server-side code or environment variables are required.

1. Push this repository to GitHub.
2. In the [Vercel dashboard](https://vercel.com/new), choose **Add New → Project** and import this GitHub repository.
3. Keep the detected settings:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`
4. Click **Deploy**. Every push to the default branch will then trigger a new deployment.

## Project structure

```
index.html                  SEO/OG meta, fonts, page shell
src/
  main.jsx                  React entry point
  App.jsx                   Page assembly
  index.css                 Tailwind v4 theme, textures, animations
  data/cafeData.js          All cafe content and links
  components/               Navbar, Hero (+3D embers), About, Food & Menu,
                            Ambience, Gallery, Location & Footer
public/images/              Cafe photography (Google Maps & Instagram)
```

# Faid Keddouri — Portfolio

A dark-mode-first personal portfolio for **Faid Keddouri**, AI Engineer & ENSIA graduate.
Built with **React + Vite**, **Tailwind CSS**, and **Framer Motion**. Static — no backend required.

Flagship case study: **L2R (Language-to-Reward)** — regime-conditional, stabilized LLM-guided
reward shaping for cooperative multi-agent reinforcement learning (QMIX).

---

## Run locally

```bash
npm install      # install dependencies (first time only)
npm run dev      # start the dev server → http://localhost:5173
```

Other scripts:

```bash
npm run build    # production build into dist/
npm run preview  # preview the production build locally
```

---

## Where to edit content

**Everything you'd want to change lives in one file:**

```
src/data/content.js
```

That includes your profile, tagline, socials, the full L2R deep-dive, other projects,
skills, and the experience/education timeline. No component edits needed for content changes.

Other things you may want to swap:

| What | Where |
|------|-------|
| Your CV / résumé PDF | `public/KEDDOURI_FAID_CV.pdf` (keep the filename, or update `profile.resume` in `content.js`) |
| L2R architecture figure | The diagram in `src/sections/FeaturedProject.jsx` is a styled placeholder. Drop your real figure into `src/assets/` and render it in the `ArchitectureDiagram` component. |
| Colors / fonts | `tailwind.config.js` (theme tokens) and the Google Fonts link in `index.html` |
| Favicon | `public/favicon.svg` |

---

## Activate the contact form (Formspree)

The contact form works out of the box as a **mailto fallback** (it opens the visitor's
email client). To make it send real submissions to your inbox:

1. Create a free form at **https://formspree.io** and copy its form ID
   (looks like `xyzabcd` — the part after `/f/`).
2. Open `src/sections/Contact.jsx` and replace:
   ```js
   const FORMSPREE_ID = 'YOUR_FORM_ID'
   ```
   with your real ID. That's it — the form auto-switches to live submission.

---

## Deploy

The site is a static build (`dist/`), so any static host works.

### Vercel (recommended)

1. Push this folder to a GitHub repo.
2. Go to **vercel.com → New Project → Import** your repo.
3. Framework preset: **Vite**. Build command `npm run build`, output dir `dist`.
   Vercel usually detects these automatically — just click **Deploy**.

Or from the CLI:

```bash
npm i -g vercel
vercel        # follow prompts; accept the Vite defaults
vercel --prod # promote to production
```

### Netlify

1. Push to GitHub, then **netlify.com → Add new site → Import an existing project**.
2. Build command: `npm run build` · Publish directory: `dist`.

Or drag-and-drop the `dist/` folder onto the Netlify dashboard after running `npm run build`.

### GitHub Pages

Works too, but needs a `base` path config in `vite.config.js` if served from a
`user.github.io/repo` subpath. Vercel/Netlify are simpler for this project.

---

## Theming (dark / light)

The site is dark-mode-first with a **light-mode toggle** (sun/moon button in the nav).
It remembers the visitor's choice in `localStorage` and falls back to their OS
`prefers-color-scheme` on first visit — with no flash of the wrong theme on load.

- **Colors for both themes** live as CSS variables in `src/index.css`
  (`:root` = dark, `:root.light` = light). Change a hex there and it applies everywhere.
- To make the site **default to light** for new visitors, change the fallback in the
  pre-paint script in `index.html` and in `getInitialTheme()` in `src/theme/ThemeContext.jsx`.

## Tech notes

- **Accessibility:** honours `prefers-reduced-motion`, semantic landmarks, keyboard focus states.
- **Performance:** fonts preconnected, the hero canvas caps node count on small screens and
  pauses when scrolled out of view. Production JS is ~97 KB gzipped.
- **Structure:** one component per section under `src/sections/`, shared UI under `src/components/`.

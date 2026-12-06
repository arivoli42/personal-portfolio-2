# Arivoli S — Portfolio (React + Vite)

The same portfolio as the original single-file site, rebuilt as a React app. The stylesheet is
unchanged, so it looks and behaves the same: preloader, full-page vertical slider with staggered
text reveals, themes, recruiter quick view, responsive layout.

## Run it

Requires Node.js 18+.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the production build locally
```

`vite.config.js` sets `base: './'`, so the `dist/` folder works on Vercel, Netlify, GitHub Pages
or any static host, including from a sub-folder.

## Stack

- **React 19** (function components + hooks), **Vite** for dev server and build
- **JavaScript (JSX)** for components, **plain CSS** in `src/styles.css`, **HTML** shell in `index.html`

## Project structure

```
public/                 favicon.svg, profile.jpg, Arivoli_S_Resume.pdf  (served from the site root)
src/
  main.jsx              mounts <App />
  App.jsx               page list, wires slider + header + modal + rail together
  styles.css            all styling (themes, layout, animations)
  pages/                one component per section: Hero, Metrics, About, Internships,
                        Work, Education, Contact   <- edit your content here
  components/
    Preloader.jsx       ink-fill wordmark + "stacked pages" reveal
    Header.jsx          nav links, Recruiter View, theme switcher, logo, mobile drawer
    PageShell.jsx       one full-screen page + its transition class
    PageRail.jsx        dot rail on the right edge
    RecruiterModal.jsx  one-screen summary popup
    motion.jsx          Reveal, SectionHead, CountUp, Btn (animation building blocks)
    PageContext.js      shares "revealed", stagger base delay and goTo() with each page
  hooks/
    usePageSlider.js    page state machine, wheel / touch / keyboard paging
    useTheme.js         theme state, <html data-theme>, localStorage
  utils/asset.js        builds URLs for files in public/
```

## Common edits

- **Change text / add a project**: edit the matching file in `src/pages/`. Wrap new blocks in
  `<Reveal i={n}>` (n = order on the page) to get the same staggered entrance.
- **Add a section**: create `src/pages/NewPage.jsx`, add it to the `PAGES` array in `App.jsx`
  (nav links use the page's index, see `LINKS` in `Header.jsx`).
- **Colors / themes**: CSS variables at the top of `src/styles.css`.
- **Resume**: replace `public/Arivoli_S_Resume.pdf` (keep the filename, or update `Header.jsx`
  and `RecruiterModal.jsx`).

## Notes

- Hero "View my work" now jumps to the Work page (it did nothing in the original HTML).
- The theme choice is saved in `localStorage` and applied before first paint (script in `index.html`).
- Animations respect `prefers-reduced-motion`.

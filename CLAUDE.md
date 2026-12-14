# CLAUDE.md — rules for working on this website

The site for MiArq Spaces Pvt. Ltd. See README.md for how to run, edit and publish it.
The owner is a beginner: explain changes in simple English.

## Technology (do not switch)

- React 19 + Vite 6 multi-page site, Tailwind CSS 4, Framer Motion, Lucide icons. Plain JavaScript (JSX), no TypeScript.
- One folder per page (`about/index.html` …). Each page's script is in `src/pages/<page>.jsx` and calls
  `renderPage()` from `src/lib/renderPage.jsx`, which adds the header, footer and fonts.
  A new page needs: its folder + `index.html`, a `src/pages/` file, and an entry in `vite.config.js`
  (build inputs and sitemap list) and `PAGES` in `src/lib/links.js`.
- Live at https://miarqspaces.com (Hostinger, uploaded by `.github/workflows/deploy-hostinger.yml`), with a backup
  copy on GitHub Pages under `/MI-Architects-and-Interiors/`. The site must work from both, so never hard-code
  a path or domain: use `asset()` (`src/lib/asset.js`) for files and `src/lib/links.js` for page links; in HTML use
  `%BASE%` / `%SITE_URL%`.
- Never touch DNS, nameservers or email settings for miarqspaces.com (email runs on GoDaddy).

## Code rules

- Content lives in `src/data/` (business details, projects, services). Components should not repeat it.
- Links are built only in `src/lib/links.js`. Header "Start Your Project" → `FORM_URL` (the form);
  every other enquiry button → `WHATSAPP_URL` / `contactLink()`.
- Images: always the `Picture` component with a key from `src/data/image-manifest.json` and a real `alt`
  text. Add photos to `assets-src/` and run `npm run images`; never edit `public/images/` by hand.
- Styling with Tailwind classes and the colour tokens in `src/index.css` (`bronze`, `espresso`, `ivory`,
  `charcoal`, `ink`, `taupe`, `line`, `paper`). No new colours without a reason.
- Mobile first: check 375px, 768px and 1280px wide. Nothing may scroll sideways.
  Centred-on-mobile text uses the `.mc` / `.mc-list` / `.mc-row` helpers.
- Respect reduced motion (`MotionConfig reducedMotion="user"` is already set; don't force animations).
- Short comments that say *why*, not *what*. Clear names. Delete code that is no longer used.
- One `<h1>` per page. Every page keeps its own title, description, canonical and Open Graph tags.

## Content rules (from the owner — always follow)

- Do not invent achievements, statistics, awards, testimonials, services, clients or contact details.
  Only use what the owner has given or what is in the company profile.
- Never show "sent" on the form unless the email service confirms success.
- Do not redraw, distort or restyle the logo. Recolouring and resizing via `npm run brand` only.
- Do not replace real project photos with unrelated stock images.

## Checks before saying a change is done

1. `npm run build` passes with no errors.
2. All five pages load in `npm run dev` with no console errors; links and the form still work.
3. Mobile and desktop layouts look right.

## Git and publishing

- Commit each step separately with a clear message. Push to `main` only when the owner asks:
  pushing publishes miarqspaces.com within about 2 minutes.
- Never commit `.env` or any key. Form keys go in GitHub Actions secrets.

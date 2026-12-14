# MiArq Spaces — website

The website of MiArq Spaces Pvt. Ltd. (Design · Build · Manufacture), Ahmedabad.

Live: https://jishnuevolve-create.github.io/MI-Architects-and-Interiors/

Built with **React 19**, **Vite 6**, **Tailwind CSS 4**, **Framer Motion** (animation) and **Lucide** (icons).
There is no server or database: the build is a folder of plain HTML, CSS, JavaScript and images.

## Run it on your computer

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
npm install        # once, downloads the tools
npm run dev        # opens the site at http://localhost:5173 and reloads as you edit
npm run build      # makes the finished site in the dist/ folder
npm run preview    # shows the dist/ folder, to check a build before publishing
```

## Pages

| Page | Address | Built from |
| --- | --- | --- |
| Home | `/` | `index.html` → `src/pages/home.jsx` |
| About | `/about/` | `about/index.html` → `src/pages/about.jsx` |
| Capabilities | `/capabilities/` | `capabilities/index.html` → `src/pages/capabilities.jsx` |
| Projects | `/projects/` | `projects/index.html` → `src/pages/projects.jsx` |
| Contact (quotation form) | `/contact/` | `contact/index.html` → `src/pages/contact.jsx` |

Each `index.html` holds that page's title, description, link-preview tags and Google data.
Every page starts through `src/lib/renderPage.jsx`, which adds the shared header, footer and fonts.

## Where to change things

| What | File |
| --- | --- |
| Phones, email, address, WhatsApp, Instagram, figures, client names, menu | `src/data/site.js` |
| Projects (names, sector, text, photos) | `src/data/projects.js` |
| Capabilities / services | `src/data/services.js` |
| "Why work with us" points | `src/data/content.js` |
| Where buttons and links go | `src/lib/links.js` |
| Colours, fonts, shared styles | `src/index.css` |
| Page sections | `src/components/` (home), `src/components/inner/` (other pages), `src/components/ui/` (small shared parts) |

## Enquiries

- **"Start Your Project" in the header** opens the quotation form (`/contact/`).
- **Every other enquiry button** (hero, closing panels, project galleries, footer Contact) opens a WhatsApp chat
  with a ready-written message. The number is `whatsapp` in `src/data/site.js`.

**Form emails** go to the `email` in `src/data/site.js` (now info.miarch@gmail.com) through
[FormSubmit](https://formsubmit.co). FormSubmit sends that inbox a one-time **"Activate Form"** email; until
someone clicks it, the form shows an error and no enquiries are delivered.
To use Web3Forms or Formspree instead, see `.env.example` (and add the key as a GitHub secret, below).
The form never shows "sent" unless the service confirms it.

## Photos, logo and video

- Original photos live in `assets-src/` (`photos/`, `film/`, and `work/<project>/` for project galleries).
  After adding or replacing one, run `npm run images`. It makes web-size WebP copies in `public/images/` and
  updates `src/data/image-manifest.json`. Refer to a photo by its key, e.g. `photos/hero-lobby`.
  A key with no photo yet shows a labelled placeholder instead of breaking the page.
- The logo master is `assets-src/brand/miarq-wordmark.png` (white on transparent). Run `npm run brand` to
  remake the header/footer logo, the browser-tab icon and the link-preview image in `public/brand/`.
- The studio film is `public/media/miarq-film.mp4` (720p, no sound, about 8 MB). Keep any replacement small:
  it plays automatically on the Home and Capabilities pages.

## Publish

Pushing to the `main` branch on GitHub publishes the site automatically
(`.github/workflows/deploy-pages.yml`). It takes about a minute.

**One-time setting (recommended):** on GitHub, **Settings → Pages → Build and deployment → Source:
GitHub Actions**. While it is set to "Deploy from a branch", GitHub briefly publishes the raw source after
each push and the site can show blank for a few minutes until the workflow publishes the built site again.

Optional GitHub secrets (**Settings → Secrets and variables → Actions**): `VITE_WEB3FORMS_KEY` or
`VITE_FORMSPREE_ID` for form delivery.

**Own domain later:** set `SITE_URL` (for example `https://www.miarqspaces.com`) in the workflow so the
sitemap, canonical and link-preview addresses use it, and set `BASE_PATH` to `/`.
Any static host also works (Netlify, Vercel, Cloudflare Pages, Hostinger): build command `npm run build`,
output folder `dist`.

## Undo

Each change is a Git commit, so any of them can be undone. The tag `before-cleanup-2026-12-14` marks the
site just before the code clean-up.

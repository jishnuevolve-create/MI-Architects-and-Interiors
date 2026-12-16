# MiArq Spaces — website

The website of MiArq Spaces Pvt. Ltd. (Design · Build · Manufacture), Ahmedabad.

Live: **https://miarqspaces.com** (backup copy: https://jishnuevolve-create.github.io/MI-Architects-and-Interiors/)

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

**Form emails** go to **info@miarqspaces.com** through [Web3Forms](https://web3forms.com) (about 1 second).
The access key is the GitHub secret `VITE_WEB3FORMS_KEY`; the inbox it delivers to is set on web3forms.com.
Without that secret the form falls back to FormSubmit (slow, often 30+ seconds) using the `email` in `src/data/site.js`.
The form never shows "sent" unless the service confirms it.

## Photos, logo and video

- Original photos live in `assets-src/` (`photos/`, `film/`, and `work/<project>/` for project galleries).
  After adding or replacing one, run `npm run images`. It makes web-size WebP copies in `public/images/` and
  updates `src/data/image-manifest.json`. Refer to a photo by its key, e.g. `photos/hero-lobby`.
  A key with no photo yet shows a labelled placeholder instead of breaking the page.
- **Client logos** (home and About pages): put the logo file in `assets-src/clients/` (e.g. `cbre.jpg`), run
  `npm run images`, then add `logo: 'clients/cbre'` to that client in `src/data/site.js` (clients without a logo are not shown). The script trims the
  margin and evens out the background; the grid sizes every logo to look equally big.
- The logo master is `assets-src/brand/miarq-wordmark.png` (white on transparent). Run `npm run brand` to
  remake the header/footer logo, the browser-tab icon and the link-preview image in `public/brand/`.
- The studio film is `public/media/miarq-film.mp4` (720p, no sound, about 8 MB). Keep any replacement small:
  it plays automatically on the Home and Capabilities pages.

## Publish

Pushing to the `main` branch on GitHub publishes the site automatically, in about 2 minutes:

1. **miarqspaces.com (main site, Hostinger)** — `.github/workflows/deploy-hostinger.yml` builds the site and
   uploads the changed files to Hostinger's `public_html` folder over encrypted FTP. It needs three secrets under
   **Settings → Secrets and variables → Actions → Repository secrets**: `FTP_SERVER`, `FTP_USERNAME`,
   `FTP_PASSWORD` (a Hostinger FTP account whose folder is `public_html`). If one is missing, the run stops and
   says which.
2. **GitHub Pages (backup copy)** — `.github/workflows/deploy-pages.yml`. Its pages name miarqspaces.com as the
   main address, so Google lists the domain, not the copy.

`public/.htaccess` holds the Hostinger server settings: always https, `www.` sent to the plain address, the
not-found page, and browser caching.

**Domain and email:** miarqspaces.com is registered at GoDaddy and its DNS is managed there; the website
record points to Hostinger and **email runs on GoDaddy** (MX records). Publishing never touches DNS or email.
Never change the nameservers or the MX / TXT / `_dmarc` / `email` records unless you mean to move email.

To check a build on your computer before pushing: `npm run build` then `npm run preview`.

Optional GitHub secrets: `VITE_WEB3FORMS_KEY` or `VITE_FORMSPREE_ID` for form delivery.

## Undo

Each change is a Git commit, so any of them can be undone. The tag `before-cleanup-2026-12-14` marks the
site just before the code clean-up.

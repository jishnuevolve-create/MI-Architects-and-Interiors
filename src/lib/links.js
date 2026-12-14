import { whatsappLink } from '../data/site.js';

/**
 * Every link inside the site is built here, so page addresses live in one place.
 *
 * Pages each live in their own folder under the base path:
 *   home -> <base>   about -> <base>about/   capabilities -> <base>capabilities/
 *   projects -> <base>projects/   contact -> <base>contact/ (the quotation form)
 * The base path is "/" on a normal domain and "/<repo>/" on GitHub Pages.
 *
 * Enquiries: only the header's "Start Your Project" opens the form (FORM_URL).
 * Every other enquiry button, and the footer's Contact link, opens WhatsApp (WHATSAPP_URL).
 */
const BASE = import.meta.env.BASE_URL;

export const PAGES = ['about', 'capabilities', 'projects', 'contact'];

/** The quotation form page. */
export const FORM_URL = `${BASE}contact/`;

/** WhatsApp chat with a ready-written enquiry. */
export const WHATSAPP_URL = whatsappLink("Hello MiArq Spaces, I'd like to discuss a project.");

/** WhatsApp enquiry about one project, e.g. from a project's gallery. */
export const contactLink = ({ project } = {}) =>
  project ? whatsappLink(`Hello MiArq Spaces, I'd like a space like your "${project}" project.`) : WHATSAPP_URL;

/** Address of a page by id. "contact" here means the WhatsApp enquiry (used by the footer). */
export const pageLink = (id) => (id === 'home' ? BASE : id === 'contact' ? WHATSAPP_URL : `${BASE}${id}/`);

/** Projects page opened on one sector. */
export const sectorLink = (id) => `${BASE}projects/?sector=${encodeURIComponent(id)}`;

/** Id of the page being viewed: "home", "about", "capabilities", "projects" or "contact". */
export function currentPage() {
  const rest = window.location.pathname.slice(BASE.length).replace(/\/+$/, '');
  return PAGES.includes(rest) ? rest : 'home';
}

/**
 * WhatsApp links open in a new tab so the site stays open. Set once for the whole page,
 * so every enquiry button gets it without repeating target/rel attributes.
 */
export function openWhatsAppInNewTab() {
  document.addEventListener(
    'click',
    (e) => {
      const a = e.target.closest?.('a[href^="https://wa.me/"]');
      if (a) {
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
      }
    },
    true,
  );
}

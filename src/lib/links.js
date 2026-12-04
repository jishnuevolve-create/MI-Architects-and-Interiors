import { whatsappLink } from '../data/site.js';

/**
 * Pages of the site. Each lives in its own folder under the base path:
 *   home -> <base>   about -> <base>about/   capabilities -> <base>capabilities/
 *   projects -> <base>projects/
 *   contact -> <base>contact/  (quotation form; reached from the header's Start Your Project)
 * Every other enquiry button goes to WhatsApp.
 * The base path is "/" on a normal domain and "/<repo>/" on GitHub Pages.
 */
const BASE = import.meta.env.BASE_URL;

export const PAGES = ['about', 'capabilities', 'projects', 'contact'];

/** The quotation form page. Only the header's "Start Your Project" button links here. */
export const FORM_URL = `${BASE}contact/`;

/** WhatsApp chat with a ready-written enquiry. Every "Start your project"-style button uses this. */
export const ENQUIRY_URL = whatsappLink("Hello MiArq Spaces, I'd like to discuss a project.");

/** Enquiry about a particular project, e.g. from a project's gallery. */
export const contactLink = ({ project } = {}) =>
  project ? whatsappLink(`Hello MiArq Spaces, I'd like a space like your "${project}" project.`) : ENQUIRY_URL;

/** Kept for existing imports: the enquiry link. */
export const CONTACT_URL = ENQUIRY_URL;

/** URL of a page by id ("home" for the home page, "contact" for the WhatsApp enquiry). */
export const pageLink = (id) => (id === 'home' ? BASE : id === 'contact' ? ENQUIRY_URL : `${BASE}${id}/`);

export const PROJECTS_URL = pageLink('projects');

/** Link to a section of the home page; works from any page. */
export const homeLink = (id) => `${BASE}#${id}`;

/** Projects page opened on one sector. */
export const sectorLink = (id) => `${PROJECTS_URL}?sector=${encodeURIComponent(id)}`;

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

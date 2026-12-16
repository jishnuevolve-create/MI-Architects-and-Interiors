/**
 * Central business details. Values come from the supplied company profile (2025/26),
 * the studio's Instagram profile, and the company name supplied by the client.
 * Update this one file when details change.
 */
export const site = {
  name: 'MiArq Spaces',
  legalName: 'MiArq Spaces Pvt. Ltd.',
  tagline: 'Design · Build · Manufacture',
  founder: 'Ar. Mihir Patel',
  description:
    'Design + build interiors and turnkey fit-out from Ahmedabad, led by Ar. Mihir Patel: residential, corporate, education, hospitality, retail and health projects, with our own design studio, site teams and furniture factory.',

  phones: [
    { label: '+91 99044 49410', href: 'tel:+919904449410' },
    { label: '+91 90169 94161', href: 'tel:+919016994161' },
  ],
  email: 'info@miarqspaces.com',

  /**
   * WhatsApp number in international format without "+" or spaces, e.g. "919904449410".
   * Leave empty until the studio confirms which number is on WhatsApp —
   * every WhatsApp button on the site stays hidden while this is empty.
   */
  whatsapp: '919016994161',

  address: {
    street: 'Plot No. 781, Sola',
    city: 'Ahmedabad',
    region: 'Gujarat',
    postalCode: '380060',
    country: 'IN',
    display: 'Plot No. 781, Sola, Ahmedabad, Gujarat 380060',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=MI+Architect+%26+Associates+Plot+No.+781+Sola+Ahmedabad+380060',
  },

  instagram: {
    handle: '@mi_architects_interiors',
    url: 'https://www.instagram.com/mi_architects_interiors/',
  },

  /** Figures from the supplied company profile (updated edition). Edit or remove as needed. */
  facts: [
    { value: '15+', label: 'Years of practice' },
    { value: '200+', label: 'Clients served' },
    { value: '50+', label: 'Team members' },
    { value: '50+', label: 'Onboarded vendors' },
  ],

  sectors: ['Residential', 'Commercial', 'Retail', 'Education', 'Healthcare'],

  /**
   * Clients from the company profile and the owner. `logo` is a file in assets-src/clients
   * (then run npm run images); a client without one is shown by name. Logos first, so the grid stays tidy.
   * `size` nudges a logo that looks too light or too heavy next to the others (1 = normal).
   */
  clients: [
    { name: 'Asian Paints', logo: 'clients/asian-paints', size: 1.15 },
    { name: 'Voltas', logo: 'clients/voltas' },
    { name: 'Hitachi Energy', logo: 'clients/hitachi' },
    { name: 'Calvin Klein', logo: 'clients/calvin-klein' },
    { name: 'OYO', logo: 'clients/oyo', size: 0.9 },
    { name: 'Indian Potash Limited', logo: 'clients/indian-potash', size: 1.15 },
    { name: 'Sanjivani Hospital', logo: 'clients/sanjivani', size: 1.3 },
    { name: 'Sahjanand Group', logo: 'clients/sahjanand-group', size: 1.2 },
    { name: 'LOFY', logo: 'clients/lofy', size: 0.75 },
    { name: 'Laundry Post', logo: 'clients/laundry-post' },
    { name: 'CBRE' },
    { name: 'Pandora' },
    { name: 'French Connection' },
    { name: 'Flourish' },
    { name: 'Home Versity' },
  ],
};

export const whatsappLink = (text = '') =>
  site.whatsapp
    ? `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`
    : null;

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'capabilities', label: 'Capabilities' },
  { id: 'contact', label: 'Contact' },
];

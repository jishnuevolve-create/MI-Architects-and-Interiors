import Reveal from './ui/Reveal.jsx';
import Picture, { imageInfo } from './ui/Picture.jsx';
import { site } from '../data/site.js';

// Logos come in every shape, from a long wordmark to a tall emblem. Sizing each one to the
// same area (not the same width or height) makes them look equally large side by side.
const LOGO_AREA = 4800; // px² at full size; smaller screens scale it with --logo-scale
const MAX_HEIGHT = 80;

function logoSize(name, size = 1) {
  const { width, height } = imageInfo(name);
  const aspect = width / height;
  const h = Math.min(Math.sqrt(LOGO_AREA / aspect), MAX_HEIGHT);
  return { width: `calc(var(--logo-scale) * ${Math.round(h * aspect * size)}px)`, aspectRatio: `${width} / ${height}` };
}

/** Clients that have a logo, in one even, fine-ruled grid. A client is listed once its logo is added. */
export function ClientGrid() {
  const withLogo = site.clients.filter((c) => c.logo && imageInfo(c.logo));
  return (
    <ul className="grid grid-cols-2 overflow-hidden rounded-[28px] border border-line bg-white [--logo-scale:0.75] sm:[--logo-scale:0.95] md:grid-cols-5 md:[--logo-scale:0.75] lg:[--logo-scale:1.1]">
      {withLogo.map((c, i) => (
        <Reveal
          as="li"
          key={c.name}
          delay={(i % 5) * 0.04}
          className="-mt-px -ml-px flex min-h-[100px] items-center justify-center border-t border-l border-line px-4 sm:min-h-[120px] lg:min-h-[140px]"
        >
          <Picture
            name={c.logo}
            alt={`${c.name} logo`}
            className="max-w-full !bg-transparent"
            imgClassName="object-contain"
            style={logoSize(c.logo, c.size)}
          />
        </Reveal>
      ))}
    </ul>
  );
}

/** Home page client section. */
export default function Clients() {
  return (
    <section id="clients" className="bg-ivory py-20 md:py-24">
      <div className="container-x !max-w-[1440px]">
        <Reveal className="mc">
          <p className="eyebrow">Our clients</p>
          <h2 className="display mt-4 text-[30px] md:text-[40px]">
            Trusted by <em className="text-bronze-deep">Leading Brands.</em>
          </h2>
        </Reveal>
        <div className="mt-10">
          <ClientGrid />
        </div>
      </div>
    </section>
  );
}

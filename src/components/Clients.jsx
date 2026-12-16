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

/** Every client in one even, fine-ruled grid: the logo when we have it, otherwise the name. */
export function ClientGrid() {
  return (
    <ul className="grid grid-cols-3 overflow-hidden rounded-[28px] border border-line bg-white [--logo-scale:0.62] sm:[--logo-scale:0.95] lg:grid-cols-5 lg:[--logo-scale:1.1]">
      {site.clients.map((c, i) => (
        <Reveal
          as="li"
          key={c.name}
          delay={(i % 5) * 0.04}
          className="-mt-px -ml-px flex min-h-[92px] items-center justify-center border-t border-l border-line px-3 text-center sm:min-h-[120px] lg:min-h-[140px]"
        >
          {c.logo && imageInfo(c.logo) ? (
            <Picture
              name={c.logo}
              alt={`${c.name} logo`}
              className="max-w-full !bg-transparent"
              imgClassName="object-contain"
              style={logoSize(c.logo, c.size)}
            />
          ) : (
            <span className="display text-[15px] leading-tight text-charcoal/75 sm:text-[19px] md:text-[22px]">{c.name}</span>
          )}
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

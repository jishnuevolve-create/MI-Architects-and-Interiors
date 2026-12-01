import { Award, Factory, Handshake, Users } from 'lucide-react';
import Parallax from './ui/Parallax.jsx';
import Picture from './ui/Picture.jsx';
import Reveal from './ui/Reveal.jsx';
import { site } from '../data/site.js';

const factIcons = [Award, Handshake, Users, Factory];

/** Full-width split: text on the left, a photograph running to the right edge, figures below. */
export default function About() {
  return (
    <section id="about" className="bg-paper">
      <div className="grid lg:grid-cols-2">
        <div className="mc flex items-center px-5 py-16 md:px-10 md:py-24 lg:py-28 lg:pr-16 lg:pl-[max(40px,calc((100vw-1440px)/2+40px))]">
          <Reveal className="max-w-[600px]">
            <p className="eyebrow">About us</p>
            <h2 className="display mt-5 text-[30px] md:text-[46px] lg:text-[44px] xl:text-[54px]">
              Design-Led. <em className="block whitespace-nowrap text-bronze-deep">Execution-Driven.</em>
            </h2>
            <p className="mt-7 max-w-[540px] text-[16.5px] leading-[1.85] text-ink">
              {site.name} is an integrated interiors and turnkey solutions company. We design spaces with intent, make
              their furniture in our own factory and build them with our own site teams, across residential,
              commercial, retail, education and healthcare projects.
            </p>
            <p className="mt-5 max-w-[540px] text-[15px] leading-[1.8] text-ink/80">
              Led by founder {site.founder}, with one team accountable from the first site visit to handover.
            </p>
          </Reveal>
        </div>
        <Parallax amount={7} className="aspect-[4/3] w-full lg:aspect-auto lg:min-h-[640px]">
          <Picture
            name="work/stone-and-timber-home/01"
            alt="Living room with a book-matched dark marble wall, warm wall lights and tan leather armchairs"
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="h-full w-full"
          />
        </Parallax>
      </div>

      {/* Figures from the company profile */}
      <dl className="grid grid-cols-2 border-y border-line md:grid-cols-4">
        {site.facts.map((f, i) => {
          const Icon = factIcons[i % factIcons.length];
          return (
            <Reveal
              key={f.label}
              delay={i * 0.06}
              className={`flex flex-col items-center px-4 py-10 text-center md:py-12 ${i % 2 ? 'border-l border-line' : ''} ${
                i > 1 ? 'border-t border-line md:border-t-0' : ''
              } ${i === 2 ? 'md:border-l' : ''}`}
            >
              <Icon size={28} strokeWidth={1.3} className="text-bronze" />
              <dd className="display mt-3 text-[34px] text-charcoal md:text-[44px]">{f.value}</dd>
              <dt className="mt-1 text-[13px] text-ink/80">{f.label}</dt>
            </Reveal>
          );
        })}
      </dl>
    </section>
  );
}

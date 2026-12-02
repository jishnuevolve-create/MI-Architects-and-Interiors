import { Award, Factory, Handshake, Users } from 'lucide-react';
import Reveal from './ui/Reveal.jsx';
import { site } from '../data/site.js';

const factIcons = [Award, Handshake, Users, Factory];

/** Centred introduction with the company figures below. */
export default function About() {
  return (
    <section id="about" className="bg-paper">
      <div className="container-x !max-w-[1440px] py-20 text-center md:py-28 lg:py-32">
        <Reveal className="mx-auto max-w-[860px]">
          <p className="eyebrow justify-center">About us</p>
          <h2 className="display mt-6 text-[32px] md:text-[50px] xl:text-[60px]">
            Design-Led. <em className="block text-bronze-deep">Execution-Driven.</em>
          </h2>
          <p className="mx-auto mt-8 max-w-[720px] text-[16.5px] leading-[1.9] text-ink md:text-[18px]">
            {site.name} is an integrated interiors and turnkey solutions company. We design spaces with intent, make
            their furniture in our own factory and build them with our own site teams, across residential,
            commercial, retail, education and healthcare projects.
          </p>
        </Reveal>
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

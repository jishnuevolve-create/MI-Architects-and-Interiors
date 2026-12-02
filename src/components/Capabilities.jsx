import { Armchair, ClipboardList, Factory, HardHat, PencilRuler, Zap } from 'lucide-react';
import Reveal from './ui/Reveal.jsx';
import { services } from '../data/services.js';

/** Icon for each capability, by title. */
const icons = {
  'Design & Planning': PencilRuler,
  'Turnkey Execution': HardHat,
  'Modular Manufacturing': Factory,
  'Project Management': ClipboardList,
  'Building Services': Zap,
  'Custom Furniture': Armchair,
};

export default function Capabilities() {
  return (
    <section id="capabilities" className="bg-ivory py-20 md:py-28">
      <div className="container-x !max-w-[1440px]">
        <Reveal className="mx-auto max-w-[760px] text-center">
          <p className="eyebrow justify-center">Our capabilities</p>
          <h2 className="display mt-5 text-[34px] md:text-[46px] xl:text-[52px]">
            End-to-End <em className="text-bronze-deep">Interior Solutions.</em>
          </h2>
          <p className="mx-auto mt-6 max-w-[600px] text-[15.5px] leading-[1.8] text-ink md:text-[16.5px]">
            From concept to completion, we bring design intent, engineering coordination and manufacturing under one
            roof, so nothing is lost between contractors.
          </p>
        </Reveal>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 md:mt-16 md:gap-5 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = icons[s.title] || PencilRuler;
            return (
              <Reveal as="li" key={s.title} delay={i * 0.06}>
                <div className="group flex h-full flex-col items-center rounded-[18px] border border-line bg-paper px-7 py-10 text-center transition-[transform,box-shadow,border-color] duration-500 hover:-translate-y-1 hover:border-bronze/50 hover:shadow-[0_20px_45px_-26px_rgba(74,51,38,0.45)] md:py-12">
                  <span className="flex h-[72px] w-[72px] items-center justify-center rounded-full bg-ivory text-espresso transition-colors duration-500 group-hover:bg-bronze group-hover:text-white">
                    <Icon size={28} strokeWidth={1.5} />
                  </span>
                  <h3 className="display mt-7 text-[24px] text-charcoal md:text-[26px]">{s.title}</h3>
                  <p className="mt-3 max-w-[320px] text-[15px] leading-[1.7] text-ink/85">{s.description}</p>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

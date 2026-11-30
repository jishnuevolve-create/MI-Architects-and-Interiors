import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Building2, GraduationCap, Home, ShoppingBag, Stethoscope } from 'lucide-react';
import Picture from './ui/Picture.jsx';
import { sectors } from '../data/projects.js';
import { showSector } from '../lib/sectorEvents.js';
import { CONTACT_URL } from '../lib/links.js';

const ease = [0.22, 0.61, 0.36, 1];
export const sectorIcons = {
  residential: Home,
  corporate: Building2,
  retail: ShoppingBag,
  education: GraduationCap,
  health: Stethoscope,
};

export default function Hero() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  return (
    <section id="home" ref={ref} className="relative bg-ivory pt-[72px] md:pt-[84px]">
      <div className="relative isolate flex min-h-[620px] items-center overflow-hidden md:min-h-[calc(100svh-84px-120px)] lg:min-h-[640px]">
        {/* Full-width photograph, faded into the page colour so the headline reads over it */}
        <motion.div
          className="absolute inset-0 -z-20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.4, ease }}
        >
          <motion.div className="h-full w-full origin-right" style={reduce ? undefined : { scale: imgScale }}>
            <Picture
              name="work/double-height-residence/02"
              alt="Double-height living room with stone feature walls, layered lighting and a full-height artwork"
              sizes="100vw"
              priority
              className="h-full w-full"
              imgClassName="object-[70%_center] md:object-center"
            />
          </motion.div>
        </motion.div>
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(246,241,232,0.88)_0%,rgba(246,241,232,0.78)_55%,rgba(246,241,232,0.92)_100%)] md:bg-[linear-gradient(90deg,rgba(246,241,232,0.97)_0%,rgba(246,241,232,0.9)_32%,rgba(246,241,232,0.55)_58%,rgba(246,241,232,0.12)_85%,rgba(246,241,232,0)_100%)]"
        />

        <div className="container-x relative !max-w-[1440px] py-16 md:py-20">
          <div className="mc mx-auto max-w-[620px] md:mx-0 lg:max-w-[560px]">
            <motion.h1
              className="display text-[40px] font-normal text-charcoal sm:text-[52px] lg:text-[56px] xl:text-[64px]"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2, ease }}
            >
              Spaces Designed <span className="whitespace-nowrap">with Purpose.</span>
              <span className="font-accent mt-2 block text-[1.22em] leading-[1] font-medium text-bronze-deep italic">
                Built with Precision.
              </span>
            </motion.h1>
            <motion.p
              className="mt-7 max-w-[460px] text-[16.5px] leading-[1.75] text-ink"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.55, ease }}
            >
              Interiors designed in our studio, made in our own factory and built by our own site teams, from
              Ahmedabad.
            </motion.p>
            <motion.div
              className="mt-9 flex flex-wrap gap-3"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.7, ease }}
            >
              <a href="#projects" className="btn btn-dark">
                Explore Projects <ArrowRight size={16} strokeWidth={1.8} className="btn-arrow" />
              </a>
              <a href={CONTACT_URL} className="btn border border-espresso/30 bg-ivory/60 text-espresso backdrop-blur-sm hover:bg-espresso hover:text-white">
                Get a Free Quotation
              </a>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Sector strip */}
      <div className="relative z-10 border-y border-line bg-paper">
        <ul className="container-x !max-w-[1440px] no-scrollbar flex overflow-x-auto md:grid md:grid-cols-5 md:overflow-visible">
          {sectors.map((s, i) => {
            const Icon = sectorIcons[s.id];
            return (
              <motion.li
                key={s.id}
                className="min-w-[132px] flex-1 md:min-w-0"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 1 + i * 0.08, ease }}
              >
                <button
                  type="button"
                  onClick={() => showSector(s.id)}
                  className={`group flex w-full flex-col items-center gap-3 px-3 py-6 text-center md:py-8 ${
                    i > 0 ? 'md:border-l md:border-line' : ''
                  }`}
                >
                  <Icon size={30} strokeWidth={1.3} className="text-bronze transition-transform duration-500 group-hover:-translate-y-1" />
                  <span className="text-[15px] font-semibold text-charcoal md:text-[16.5px]">{s.name}</span>
                </button>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

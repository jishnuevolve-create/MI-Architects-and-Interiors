import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Picture from './ui/Picture.jsx';
import { WHATSAPP_URL } from '../lib/links.js';

const ease = [0.22, 0.61, 0.36, 1];

export default function Hero() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  return (
    <section id="home" ref={ref} className="relative bg-ivory">
      <div className="relative isolate flex min-h-[max(620px,100svh)] items-center overflow-hidden md:min-h-[max(680px,100svh)]">
        {/* Full-width photograph, faded into the page colour so the headline reads over it */}
        <motion.div
          className="absolute inset-0 -z-20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.4, ease }}
        >
          <motion.div className="h-full w-full origin-right" style={reduce ? undefined : { scale: imgScale }}>
            <Picture
              name="photos/hero-lobby"
              alt="Corporate lobby with a curved timber-slat ceiling, glass-walled meeting rooms and a stone reception desk"
              sizes="100vw"
              priority
              className="h-full w-full"
              imgClassName="object-[62%_center] md:object-center"
            />
          </motion.div>
        </motion.div>
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(246,241,232,0.88)_0%,rgba(246,241,232,0.78)_55%,rgba(246,241,232,0.92)_100%)] md:bg-[linear-gradient(90deg,rgba(246,241,232,0.97)_0%,rgba(246,241,232,0.9)_32%,rgba(246,241,232,0.55)_58%,rgba(246,241,232,0.12)_85%,rgba(246,241,232,0)_100%)]"
        />

        {/* Soft light band at the top so the see-through header reads over the photo */}
        <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-[160px] bg-[linear-gradient(180deg,rgba(246,241,232,0.92)_0%,rgba(246,241,232,0.55)_55%,rgba(246,241,232,0)_100%)]" />

        <div className="container-x relative !max-w-[1440px] pt-[120px] pb-16 md:pt-[140px] md:pb-20">
          <div className="mc mx-auto max-w-[620px] md:mx-0 lg:max-w-[560px]">
            <motion.h1
              className="display text-[40px] font-normal text-charcoal sm:text-[52px] lg:text-[56px] xl:text-[64px]"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2, ease }}
            >
              Spaces Designed <span className="whitespace-nowrap">with Purpose.</span>{' '}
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
              Interiors designed in our studio, made in our own factory and built by our own site teams.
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
              <a href={WHATSAPP_URL} className="btn border border-espresso/30 bg-ivory/60 text-espresso backdrop-blur-sm hover:bg-espresso hover:text-white">
                Enquire on WhatsApp
              </a>
            </motion.div>
          </div>
        </div>
      </div>

    </section>
  );
}

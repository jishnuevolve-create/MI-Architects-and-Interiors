import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { Check, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import Picture, { imageInfo } from './ui/Picture.jsx';
import Reveal from './ui/Reveal.jsx';
import { asset } from '../lib/asset.js';

const points = [
  'Kitchens, wardrobes and custom furniture made in-house',
  'CNC panel processing, edge-banding and multi-boring machines',
  'Finishing and assembly checked before dispatch',
  'Installed on site by our own teams',
];

const strip = [
  { name: 'film/edge-banding', label: 'Edge-banding' },
  { name: 'film/panel-saw', label: 'Panel processing' },
  { name: 'film/finished-unit', label: 'Ready for site' },
];

export default function Manufacturing() {
  const videoRef = useRef(null);
  const reduce = useReducedMotion();
  const [muted, setMuted] = useState(true);
  const [paused, setPaused] = useState(false); // paused by the visitor
  const poster = imageInfo('film/factory');

  // Autoplay (muted, looping) only while the film is on screen; never for reduced motion.
  useEffect(() => {
    const v = videoRef.current;
    if (!v || reduce) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !paused) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.35 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [reduce, paused]);

  const toggleSound = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
    if (!v.muted) v.play().catch(() => {});
  };

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      setPaused(false);
      v.play().catch(() => {});
    } else {
      setPaused(true);
      v.pause();
    }
  };

  const isPaused = paused || reduce;

  return (
    <section id="manufacturing" className="bg-ivory py-20 md:py-28">
      <div className="container-x !max-w-[1440px]">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="mc lg:col-span-5">
            <p className="eyebrow">Manufacturing</p>
            <h2 className="display mt-5 text-[34px] md:text-[44px] xl:text-[48px]">
              Built for <em className="text-bronze-deep">Precision &amp; Scale.</em>
            </h2>
            <p className="mt-6 text-[15.5px] leading-[1.8] text-ink">
              Our own modular furniture facility gives us control over quality, finish and timelines, from a single
              kitchen to a full commercial fit-out.
            </p>
            <ul className="mc-list mt-7 space-y-3.5">
              {points.map((p) => (
                <li key={p} className="flex gap-3 text-[15px] text-charcoal">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-bronze text-white">
                    <Check size={12} strokeWidth={2.6} />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Studio film: plays muted on a loop while in view */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="relative aspect-video overflow-hidden rounded-[16px] bg-charcoal">
              <video
                ref={videoRef}
                className="absolute inset-0 h-full w-full object-cover"
                src={asset('/media/miarq-film.mp4')}
                poster={poster ? `${poster.base}-1600.webp` : undefined}
                preload="metadata"
                muted
                loop
                playsInline
                aria-label="Studio film: our campus, design studio and furniture factory"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-[linear-gradient(180deg,rgba(42,33,27,0),rgba(42,33,27,0.7))] p-5 text-white md:p-6">
                <span className="block text-[11px] font-semibold tracking-[0.22em] text-white/75 uppercase">Inside MiArq</span>
                <span className="display mt-1 block text-[22px] md:text-[28px]">Our studio and factory</span>
              </div>
              <div className="absolute right-4 bottom-4 flex gap-2 md:right-5 md:bottom-5">
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPaused ? 'Play the film' : 'Pause the film'}
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-paper/90 text-espresso backdrop-blur-sm transition-colors hover:bg-paper"
                >
                  {isPaused ? <Play size={17} strokeWidth={1.8} className="ml-0.5" fill="currentColor" /> : <Pause size={17} strokeWidth={1.8} fill="currentColor" />}
                </button>
                <button
                  type="button"
                  onClick={toggleSound}
                  aria-label={muted ? 'Turn sound on' : 'Turn sound off'}
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-paper/90 text-espresso backdrop-blur-sm transition-colors hover:bg-paper"
                >
                  {muted ? <VolumeX size={17} strokeWidth={1.8} /> : <Volume2 size={17} strokeWidth={1.8} />}
                </button>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Same container as the film above, so the edges line up */}
        <ul className="mt-6 grid grid-cols-3 gap-3 sm:gap-4 md:mt-8 md:gap-5">
          {strip.map((f) => (
            <li key={f.name}>
              <Picture name={f.name} alt={f.label} sizes="33vw" className="aspect-[16/10] w-full rounded-[14px]" />
              <p className="mt-2 px-1 text-center text-[12px] text-ink/80 sm:text-[13px] md:text-left">{f.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

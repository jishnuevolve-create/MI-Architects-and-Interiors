import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Images } from 'lucide-react';
import Picture from './ui/Picture.jsx';
import Reveal from './ui/Reveal.jsx';
import ProjectDetail from './ProjectDetail.jsx';
import { projects, projectsBySector, sectors } from '../data/projects.js';
import { SECTOR_EVENT } from '../lib/sectorEvents.js';
import { CONTACT_URL, sectorLink } from '../lib/links.js';

const HASH_PREFIX = '#project/';
const FIRST_BATCH = 6;
const ease = [0.22, 0.61, 0.36, 1];

const AUTO_MS = 6500; // time on each sector when the panels auto-advance

/** Photos for a sector's slideshow: each project's cover, topped up from galleries (max 5). */
function slidesFor(id) {
  const list = projectsBySector(id);
  const out = list.map((p) => p.cover);
  for (let k = 1; out.length < 5 && list.some((p) => p.gallery[k]); k++) {
    list.forEach((p) => p.gallery[k] && out.length < 5 && !out.includes(p.gallery[k]) && out.push(p.gallery[k]));
  }
  return [...new Set(out)].slice(0, 5);
}

/** A sector's photos crossfading inside its panel, each with a slow zoom. */
function SectorSlides({ sector, index, sizes, reduce }) {
  const slides = slidesFor(sector.id);
  const [n, setN] = useState(0);

  useEffect(() => {
    if (reduce || slides.length < 2) return;
    let timer;
    // Stagger the panels so they don't all change at once.
    const start = setTimeout(() => {
      setN((v) => (v + 1) % slides.length);
      timer = setInterval(() => setN((v) => (v + 1) % slides.length), 3600);
    }, 1800 + index * 700);
    return () => {
      clearTimeout(start);
      clearInterval(timer);
    };
  }, [reduce, slides.length, index]);

  return (
    <div className="absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {slides.map((name, i) => (
        <div
          key={name}
          className="absolute inset-0 transition-[opacity,transform] ease-out"
          style={{
            opacity: i === n ? 1 : 0,
            transform: `scale(${i === n ? 1.0 : 1.08})`,
            transitionDuration: i === n ? '1100ms, 4200ms' : '1100ms, 1100ms',
          }}
        >
          <Picture name={name} alt="" sizes={sizes} className="h-full w-full" eager={i === 0} />
        </div>
      ))}
    </div>
  );
}

/** `onPage`: shown on the Projects page (all projects listed, no link to itself). */
export default function Projects({ onPage = false }) {
  const [active, setActive] = useState(sectors[0].id);
  const [showAll, setShowAll] = useState(onPage);
  const [openIndex, setOpenIndex] = useState(null);
  const reduce = useReducedMotion();
  const tabsRef = useRef(null);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);
  const resumeRef = useRef(null);

  // Auto-advance through the sectors on desktop while the panels are on screen.
  const auto = !reduce && !paused && inView && openIndex === null;
  useEffect(() => {
    const el = tabsRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting && window.innerWidth >= 1024), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!auto) return;
    const t = setTimeout(() => {
      setActive((a) => sectors[(sectors.findIndex((s) => s.id === a) + 1) % sectors.length].id);
      setShowAll(onPage);
    }, AUTO_MS);
    return () => clearTimeout(t);
  }, [auto, active, onPage]);

  // A visitor's own choice pauses the auto-advance for a while.
  const holdAuto = (ms = 20000) => {
    setPaused(true);
    clearTimeout(resumeRef.current);
    resumeRef.current = setTimeout(() => setPaused(false), ms);
  };
  useEffect(() => () => clearTimeout(resumeRef.current), []);

  const sector = sectors.find((s) => s.id === active);
  const list = projectsBySector(active);
  const visible = showAll ? list : list.slice(0, FIRST_BATCH);

  // A sector opens its projects on the Projects page; on desktop the first click on a
  // closed panel just opens it, a click on the open panel goes to its projects.
  const choose = (id) => {
    holdAuto();
    if (window.innerWidth >= 1024 && id !== active) {
      setActive(id);
      return;
    }
    window.location.href = sectorLink(id);
  };

  const openProject = useCallback((i) => {
    setOpenIndex(i);
    history.replaceState(null, '', `${HASH_PREFIX}${projects[i].slug}`);
  }, []);

  const navigate = useCallback((i) => openProject((i + projects.length) % projects.length), [openProject]);

  const close = useCallback(() => {
    setOpenIndex(null);
    history.replaceState(null, '', '#projects');
  }, []);

  // Arriving from another page with ?sector=<id> (header Sectors menu).
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get('sector');
    if (id && sectors.some((s) => s.id === id)) {
      setActive(id);
      // Scroll to the projects (the page may still be laying out, so try twice).
      const land = () => document.getElementById('projects')?.scrollIntoView({ block: 'start' });
      setTimeout(land, 350);
      setTimeout(land, 900); // again once photos above have taken their space
    }
  }, []);

  // Sector picked elsewhere on the page (hero strip, sector tiles, header menu).
  useEffect(() => {
    const onSector = (e) => {
      if (!e.detail?.id) return;
      setActive(e.detail.id);
      setShowAll(onPage);
    };
    window.addEventListener(SECTOR_EVENT, onSector);
    return () => window.removeEventListener(SECTOR_EVENT, onSector);
  }, []);

  // Shared links such as /#project/garden-villa open that project and its sector.
  useEffect(() => {
    const fromHash = () => {
      if (!location.hash.startsWith(HASH_PREFIX)) return;
      const i = projects.findIndex((p) => p.slug === location.hash.slice(HASH_PREFIX.length));
      if (i >= 0) {
        setActive(projects[i].sector);
        setOpenIndex(i);
      }
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
  }, []);

  return (
    <section id="projects" className="bg-paper py-20 md:py-28">
      <div className="container-x">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <Reveal className="mc md:col-span-7">
            <p className="eyebrow">Featured projects · Sector-wise</p>
            <h2 className="display mt-5 text-[34px] md:text-[44px] xl:text-[52px]">
              Five Sectors. <em className="text-bronze-deep">Designed and Built.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="mc md:col-span-5">
            <p className="text-[15.5px] leading-[1.75] text-ink md:max-w-[400px] md:justify-self-end">
              From villas to clinics, the same studio draws the plans, makes the furniture and runs the site.
              Select a sector to see its projects.
            </p>
          </Reveal>
        </div>

        {/* Sector selector — expanding image panels on desktop, a tile grid on smaller screens */}
        <div
          ref={tabsRef}
          role="tablist"
          aria-label="Sectors"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => holdAuto(2500)}
          className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-3 md:mt-16 lg:flex lg:h-[440px] lg:gap-3"
        >
          {sectors.map((s, i) => {
            const isActive = s.id === active;
            const count = projectsBySector(s.id).length;
            return (
              <motion.button
                key={s.id}
                type="button"
                role="tab"
                id={`sector-tab-${s.id}`}
                aria-selected={isActive}
                                onClick={() => choose(s.id)}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '0px 0px -10% 0px' }}
                transition={{ duration: 0.8, delay: i * 0.06, ease }}
                className={`group relative isolate aspect-[4/3] overflow-hidden ${
                  // Odd number of sectors: the last tile spans the two-column phone grid.
                  sectors.length % 2 && i === sectors.length - 1
                    ? 'col-span-2 !aspect-[2/1] sm:col-span-1 sm:!aspect-[5/4] lg:!aspect-auto'
                    : ''
                } rounded-[20px] text-left text-white transition-[flex-grow,box-shadow] duration-700 ease-[cubic-bezier(0.22,0.61,0.36,1)] sm:aspect-[5/4] lg:aspect-auto lg:h-full lg:min-w-0 ${
                  isActive
                    ? 'shadow-[0_0_0_2px_var(--color-bronze)] lg:flex-[3.2]'
                    : 'lg:flex-1 lg:hover:flex-[1.35]'
                }`}
              >
                <SectorSlides
                  sector={s}
                  index={i}
                  reduce={reduce}
                  sizes="(min-width: 1024px) 40vw, (min-width: 640px) 33vw, 50vw"
                />
                {/* Time left on this sector while auto-advancing */}
                {isActive && auto && (
                  <span
                    key={active}
                    aria-hidden="true"
                    className="absolute top-0 left-0 z-10 hidden h-[3px] bg-[#e2c393] lg:block"
                    style={{ animation: `sector-progress ${AUTO_MS}ms linear forwards` }}
                  />
                )}
                <span
                  aria-hidden="true"
                  className={`absolute inset-0 -z-10 transition-colors duration-700 ${
                    isActive
                      ? 'bg-[linear-gradient(180deg,rgba(20,20,18,0)_35%,rgba(20,20,18,0.78)_100%)]'
                      : 'bg-[linear-gradient(180deg,rgba(20,20,18,0.25)_0%,rgba(20,20,18,0.8)_100%)]'
                  }`}
                />
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-center gap-3 p-4 text-center md:p-5 lg:justify-between lg:text-left">
                  <span className="min-w-0">
                    <span
                      className={`block text-[10px] font-semibold tracking-[0.22em] text-white/70 uppercase ${
                        isActive ? '' : 'lg:hidden'
                      }`}
                    >
                      {count ? `${count} ${count === 1 ? 'project' : 'projects'}` : 'Portfolio coming soon'}
                    </span>
                    <span
                      className={`display mt-1 block truncate text-[21px] md:text-[24px] lg:text-[25px] ${
                        isActive ? '' : 'lg:rotate-180 lg:overflow-visible lg:[writing-mode:vertical-rl]'
                      }`}
                    >
                      {s.name}
                    </span>
                  </span>
                  <span
                    className={`hidden h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ivory text-charcoal transition-opacity duration-500 lg:flex ${
                      isActive ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    <ArrowRight size={16} strokeWidth={1.6} className="rotate-90" />
                  </span>
                </span>
              </motion.button>
            );
          })}
        </div>

      </div>

      <AnimatePresence>
        {openIndex !== null && (
          <ProjectDetail key="detail" index={openIndex} onClose={close} onNavigate={navigate} />
        )}
      </AnimatePresence>
    </section>
  );
}

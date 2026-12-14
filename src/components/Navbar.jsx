import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll } from 'framer-motion';
import { ArrowRight, Menu, Phone, X } from 'lucide-react';
import Logo from './ui/Logo.jsx';
import { navLinks as allLinks, site } from '../data/site.js';
import { FORM_URL, currentPage, pageLink } from '../lib/links.js';

// The header leaves out Contact: "Start Your Project" already opens the quotation form.
const navLinks = allLinks.filter((l) => l.id !== 'contact');

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false); // mobile menu
  const active = currentPage(); // the menu item for the page being viewed
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // While the mobile menu is open: stop the page scrolling behind it; Escape closes it.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      {/* Transparent at the top of every page; white once scrolled (or while the mobile menu is open). */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-500 ${
          scrolled || open ? 'bg-white shadow-[0_1px_0_var(--color-line)]' : 'bg-transparent'
        }`}
      >
        <nav aria-label="Main" className="container-x relative !max-w-[1440px] flex h-[72px] items-center justify-between md:h-[84px]">
          <a href={pageLink('home')} className="shrink-0" onClick={() => setOpen(false)}>
            <Logo tagline />
          </a>

          <ul className="hidden items-center gap-7 lg:flex xl:gap-9">
            {navLinks.map((l) => {
              const isActive = active === l.id;
              return (
                <li key={l.id}>
                  <a
                    href={pageLink(l.id)}
                    aria-current={isActive ? 'true' : undefined}
                    className={`relative py-2 text-[14.5px] font-medium transition-colors ${
                      isActive ? 'text-charcoal' : 'text-ink hover:text-charcoal'
                    }`}
                  >
                    {l.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute -bottom-0.5 left-0 h-[2px] w-full bg-bronze"
                        transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <a href={FORM_URL} className="btn btn-dark hidden !min-h-[48px] !rounded-full !px-6 !text-[14px] sm:inline-flex">
              Start Your Project <ArrowRight size={15} strokeWidth={1.8} className="btn-arrow" />
            </a>
            <button
              type="button"
              className="-mr-1 flex h-11 w-11 items-center justify-center rounded-full text-charcoal lg:hidden"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
            </button>
          </div>
          {/* Reading progress along the bottom edge of the bar */}
          <motion.span
            aria-hidden="true"
            className={`absolute right-0 -bottom-px left-0 h-[2px] origin-left bg-bronze transition-opacity duration-500 ${
              scrolled && !open ? 'opacity-100' : 'opacity-0'
            }`}
            style={{ scaleX: scrollYProgress }}
          />
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-x-0 top-[72px] bottom-0 z-40 overflow-y-auto border-t border-line bg-ivory md:top-[84px] lg:hidden"
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.25 }}
          >
            <div className="flex min-h-full flex-col px-6 pt-3 pb-6">
              <ul>
                {navLinks.map((l, i) => (
                    <motion.li
                      key={l.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.04 + i * 0.04 }}
                      className="border-b border-line"
                    >
                      <a href={pageLink(l.id)} onClick={() => setOpen(false)} className="display flex items-center justify-between py-4 text-[26px]">
                        {l.label}
                        <ArrowRight size={18} strokeWidth={1.4} className="text-bronze" />
                      </a>
                    </motion.li>
                  ))}
              </ul>
              <div className="mt-auto space-y-3 pt-10">
                <a href={FORM_URL} onClick={() => setOpen(false)} className="btn btn-dark w-full">
                  Start Your Project <ArrowRight size={16} strokeWidth={1.8} />
                </a>
                <a href={site.phones[0].href} className="btn w-full border border-line text-charcoal">
                  <Phone size={16} strokeWidth={1.6} /> Call {site.phones[0].label}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

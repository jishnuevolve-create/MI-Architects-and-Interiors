import { ArrowRight, Phone } from 'lucide-react';
import Reveal from '../ui/Reveal.jsx';
import { site } from '../../data/site.js';
import { WHATSAPP_URL } from '../../lib/links.js';

/** Closing invitation for inner pages: centred text on a full-width espresso band. */
export default function SplitCta({ title = 'Have a space in mind?', accent = 'Let’s build it together.' }) {
  return (
    <section aria-label="Start your project" className="bg-espresso text-white">
      <div className="container-x !max-w-[1440px] py-20 md:py-28">
        <Reveal className="mx-auto flex max-w-[820px] flex-col items-center text-center">
          <p className="eyebrow !text-[#e2c393] before:!bg-[#e2c393]">Start your project</p>
          <h2 className="display mt-6 text-[34px] leading-[1.12] md:text-[52px]">
            {title} <em className="block text-[#e2c393]">{accent}</em>
          </h2>
          <p className="mt-6 max-w-[520px] text-[15.5px] leading-[1.75] text-white/75 md:text-[16.5px]">
            Share your requirement and our team will get in touch with a tailored plan, timeline and estimate.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <a href={WHATSAPP_URL} className="btn !rounded-full bg-paper text-espresso hover:bg-ivory">
              Start Your Project <ArrowRight size={16} strokeWidth={1.8} className="btn-arrow" />
            </a>
            <a href={site.phones[0].href} className="btn !rounded-full border border-white/30 text-white hover:bg-white/10">
              <Phone size={15} strokeWidth={1.7} /> {site.phones[0].label}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

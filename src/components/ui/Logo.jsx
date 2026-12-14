import { site } from '../../data/site.js';
import { asset } from '../../lib/asset.js';

/**
 * The MIARQ wordmark (Concept 02 from the logo presentation), recoloured only.
 * `tone`: "dark" for light backgrounds, "light" for dark ones. `tagline` adds the
 * "Design · Build · Manufacture" line on wide screens.
 */
export default function Logo({ tone = 'dark', tagline = false, className = '' }) {
  const light = tone === 'light';
  return (
    <span className={`flex items-center ${className}`}>
      <img
        src={asset(light ? '/brand/logo-light.png' : '/brand/logo-dark.png')}
        alt=""
        width="512"
        height="96"
        className="h-[24px] w-auto md:h-[28px]"
      />
      {tagline && (
        <span
          className={`ml-6 hidden border-l pl-6 text-[10.5px] font-semibold tracking-[0.24em] uppercase xl:block ${
            light ? 'border-white/30 text-white/80' : 'border-bronze/40 text-ink'
          }`}
        >
          {site.tagline}
        </span>
      )}
      <span className="sr-only">{site.name}</span>
    </span>
  );
}

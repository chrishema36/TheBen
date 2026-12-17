import { useState } from 'react';
import { GIVING_STRIPS } from '../data/artistData';

export function GivingSection({
  onOpenGivingModal,
}: {
  onOpenGivingModal: () => void;
}) {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section
      id="cta"
      aria-label="Giving and Impact"
      className="relative z-[5] bg-[var(--tint-3)] text-[var(--tint-2)]"
    >
      <div className="tex-pebble-cream pointer-events-none absolute inset-0 z-[1] opacity-85" />

      <div className="relative z-10 mx-auto flex w-[var(--container)] flex-col pb-[clamp(5rem,9svh,6.5rem)] pt-[5.75rem] lg:min-h-svh lg:justify-between lg:pb-[clamp(5.25rem,9.5svh,6.5rem)] lg:pt-[clamp(5.25rem,10svh,6.75rem)]">
        {/* Top Condensed Display Heading */}
        <h2 className="font-heading text-[length:clamp(2.55rem,min(7vw,9.5svh),5.6rem)] uppercase leading-[0.9] tracking-[-0.02em]">
          BUILDING SOMETHING THAT LASTS
        </h2>

        {/* Interactive 5-Strip Photo Accordion matching reference editorial cleanliness */}
        <ul
          className="my-[clamp(1.75rem,3.5svh,2.75rem)] flex h-[34rem] flex-col gap-2 lg:my-[clamp(1.25rem,2.5svh,2rem)] lg:h-[56svh] lg:flex-row"
          aria-label="Philanthropy and impact highlights"
        >
          {GIVING_STRIPS.map((strip, idx) => {
            const isActive = idx === activeIdx;
            return (
              <li
                key={strip.id}
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => setActiveIdx(idx)}
                style={{
                  flexGrow: isActive ? 4.2 : 1,
                }}
                className="group relative min-h-0 min-w-0 flex-1 cursor-pointer overflow-hidden rounded-[2px] bg-[#161513] transition-[flex-grow] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
              >
                <img
                  src={strip.image}
                  alt={strip.title}
                  loading="lazy"
                  decoding="async"
                  className={`size-full object-cover transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isActive
                      ? 'scale-[1.02] grayscale-0 brightness-95'
                      : 'scale-100 grayscale brightness-75 group-hover:brightness-90'
                  }`}
                />
                <div
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent transition-opacity duration-500 ${
                    isActive ? 'opacity-90' : 'opacity-25'
                  }`}
                />
                {/* Minimal editorial label shown only on expanded strip */}
                <div
                  className={`pointer-events-none absolute inset-x-0 bottom-0 p-4 text-[var(--primary)] transition-all duration-500 lg:p-6 ${
                    isActive
                      ? 'translate-y-0 opacity-100'
                      : 'translate-y-2 opacity-0'
                  }`}
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--secondary)]">
                    0{idx + 1} · {strip.title}
                  </p>
                  <p className="mt-1 max-w-md text-xs leading-relaxed text-[var(--primary)]/90 sm:text-sm">
                    {strip.caption}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>

        {/* Bottom 3-Column Bar */}
        <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)_auto] lg:items-center lg:gap-[var(--gap)]">
          <h3 className="text-[length:clamp(1.125rem,1.6vw,1.375rem)] font-extrabold leading-[1.1] tracking-[-0.015em]">
            Light My Candle &amp; Mission 2027
          </h3>
          <p className="max-w-[30em] text-pretty text-[length:var(--text-body)] leading-[1.55] text-[var(--tint-2)]/80">
            Beyond the arena lights—standing with vulnerable youth in Rwanda and championing cancer awareness across the region.
          </p>
          <button
            type="button"
            onClick={onOpenGivingModal}
            className="btn-secondary justify-self-start lg:justify-self-end"
          >
            <span className="btn-label">Learn more</span>
          </button>
        </div>
      </div>
    </section>
  );
}

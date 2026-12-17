import { useEffect, useRef, useState } from 'react';
import { VENTURES, type VentureItem } from '../data/artistData';

export function VenturesSection({
  onOpenVenturesModal,
}: {
  onOpenVenturesModal: (initialVenture?: VentureItem) => void;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [mobileIdx, setMobileIdx] = useState(0);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      const el = stageRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const total = Math.max(1, el.offsetHeight - vh);
      const scrolled = Math.min(total, Math.max(0, -rect.top));
      const ratio = scrolled / total;
      const idx = Math.min(
        VENTURES.length - 1,
        Math.max(0, Math.floor(ratio * VENTURES.length))
      );
      setActiveIndex(idx);
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const jumpToVenture = (idx: number) => {
    const el = stageRef.current;
    if (!el) return;
    const top = window.scrollY + el.getBoundingClientRect().top;
    const vh = window.innerHeight || 900;
    const total = Math.max(1, el.offsetHeight - vh);
    const targetY = top + ((idx + 0.35) / VENTURES.length) * total;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  const active = VENTURES[activeIndex];
  const mobileVenture = VENTURES[mobileIdx];

  return (
    <section
      id="services"
      aria-label="Ventures"
      className="relative z-[4] bg-[var(--background)] text-[var(--foreground)]"
    >
      {/* Desktop Sticky 6-Venture Scroll Stage */}
      <div
        ref={stageRef}
        className="relative hidden lg:block"
        style={{ height: '620svh' }}
      >
        <div className="sticky top-0 h-svh w-full overflow-clip bg-[var(--background)]">
          <div className="tex-pebble-dark pointer-events-none absolute inset-0 z-[1] opacity-70" />

          {/* Massive 20vw Background Heading */}
          <div className="pointer-events-none absolute inset-x-0 top-[clamp(4.5rem,11svh,6.5rem)] z-[2] mx-auto w-[var(--container)]">
            <h2
              className="font-heading select-none text-center text-[length:20vw] uppercase leading-[0.86] tracking-[-0.02em] text-transparent"
              style={{
                backgroundColor: 'color-mix(in srgb, var(--fog) 70%, var(--accent))',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                maskImage: 'linear-gradient(black 10%, rgba(0,0,0,0.3) 100%)',
                WebkitMaskImage: 'linear-gradient(black 10%, rgba(0,0,0,0.3) 100%)',
              }}
            >
              VENTURES
            </h2>
          </div>

          {/* Center Cutout Portrait OR Overlapping Polaroid Pairs */}
          <div className="pointer-events-none absolute inset-x-0 bottom-[16svh] top-[12svh] z-[5] flex items-center justify-center">
            {active.isCutout ? (
              <div className="relative flex h-full w-full items-end justify-center">
                <img
                  key={active.id}
                  src={active.primaryImage}
                  alt={active.title}
                  className="h-[74svh] max-h-[690px] w-auto translate-x-[5%] translate-y-[4svh] object-contain drop-shadow-[0_30px_50px_rgba(0,0,0,0.8)] transition-all duration-700"
                />
              </div>
            ) : (
              <div
                key={active.id}
                className="relative aspect-[4/5] h-[min(58svh,36vw)] -translate-x-[18%] transition-all duration-500"
              >
                {/* Back Tilted Cream-Bordered Polaroid */}
                {active.secondaryImage && (
                  <div
                    className="absolute left-[64%] top-[12%] w-full rotate-[3.5deg] rounded-[2px] bg-[var(--primary)] p-[3%]"
                    style={{
                      boxShadow:
                        '0 1.5rem 3rem -0.75rem color-mix(in srgb, var(--deep) 80%, transparent)',
                    }}
                  >
                    <img
                      src={active.secondaryImage}
                      alt={`${active.title} secondary`}
                      className="aspect-[4/5] w-full object-cover"
                    />
                  </div>
                )}

                {/* Front Tilted Cream-Bordered Polaroid */}
                <div
                  className="relative left-0 top-0 w-full -rotate-[4deg] rounded-[2px] bg-[var(--primary)] p-[3%]"
                  style={{
                    boxShadow:
                      '0 1.5rem 3rem -0.75rem color-mix(in srgb, var(--deep) 85%, transparent)',
                  }}
                >
                  <img
                    src={active.primaryImage}
                    alt={active.title}
                    className="aspect-[4/5] w-full object-cover"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Bottom Labels, Progress Dots & View All Pill */}
          <div className="absolute inset-x-0 bottom-[clamp(4.75rem,10svh,6.5rem)] z-[10] mx-auto flex w-[var(--container)] flex-row items-end justify-between gap-[1.25rem]">
            <div className="flex items-start gap-[clamp(1.5rem,3.4vw,3.25rem)]">
              {/* Vertical Progress Dots */}
              <div
                role="tablist"
                aria-label="Ventures navigation"
                className="mt-[0.375rem] flex flex-col gap-[6px]"
              >
                {VENTURES.map((v, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={v.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Jump to ${v.title}`}
                      onClick={() => jumpToVenture(idx)}
                      className={`w-[7px] cursor-pointer rounded-full transition-all duration-300 ${
                        isActive
                          ? 'h-[26px] bg-[var(--secondary)]'
                          : 'h-[7px] bg-[var(--foreground)]/35 hover:bg-[var(--foreground)]/70'
                      }`}
                    />
                  );
                })}
              </div>

              {/* Active Venture Copy */}
              <div className="max-w-[22.5rem] rounded-xl bg-[var(--background)]/55 p-1 backdrop-blur-[2px] xl:max-w-[25rem] xl:bg-transparent xl:p-0 xl:backdrop-blur-none">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--secondary)]">
                  {active.year} · {active.subtitle}
                </p>
                <h3 className="mt-1 text-[length:clamp(1.375rem,2vw,1.75rem)] font-extrabold leading-[1.1] tracking-[-0.015em] text-[var(--foreground)]">
                  {active.title}
                </h3>
                <p className="mt-2 text-pretty text-[length:var(--text-body)] leading-[1.5] text-[var(--foreground)]/80">
                  {active.description}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onOpenVenturesModal(active)}
              className="btn-primary min-h-[3.25rem] px-[2.25rem] text-[0.875rem]"
            >
              <span className="btn-label">View all</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Frosted Card Carousel */}
      <div className="relative overflow-hidden px-[var(--gutter)] py-[4.5rem] lg:hidden">
        <div className="tex-pebble-dark pointer-events-none absolute inset-0 opacity-60" />

        <div className="relative z-10">
          <h2
            className="font-heading select-none text-center text-[length:20vw] uppercase leading-[0.86] text-transparent"
            style={{
              backgroundColor: 'color-mix(in srgb, var(--fog) 70%, var(--accent))',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              maskImage: 'linear-gradient(black 10%, rgba(0,0,0,0.3) 100%)',
              WebkitMaskImage: 'linear-gradient(black 10%, rgba(0,0,0,0.3) 100%)',
            }}
          >
            VENTURES
          </h2>

          {/* Tilted Polaroids above Frosted Card */}
          <div className="relative mx-auto -mt-4 mb-5 flex aspect-[4/4.3] max-w-[18rem] items-center justify-center">
            {mobileVenture.secondaryImage && (
              <div className="absolute left-[22%] top-[10%] w-[72%] rotate-[4deg] rounded-[2px] bg-[var(--primary)] p-[3%] shadow-xl">
                <img
                  src={mobileVenture.secondaryImage}
                  alt=""
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
            )}
            <div className="relative w-[78%] -rotate-[3.5deg] rounded-[2px] bg-[var(--primary)] p-[3%] shadow-2xl">
              <img
                src={mobileVenture.isCutout ? '/images/theben-portrait.webp' : mobileVenture.primaryImage}
                alt={mobileVenture.title}
                loading="lazy"
                decoding="async"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[var(--card)]/70 p-6 backdrop-blur-md">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--secondary)]">
              {mobileVenture.year} · {mobileVenture.subtitle}
            </p>
            <h3 className="mt-1 text-xl font-extrabold text-[var(--foreground)]">
              {mobileVenture.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--foreground)]/80">
              {mobileVenture.description}
            </p>

            <div className="mt-6 flex items-center justify-between gap-4">
              <div className="flex items-center gap-[6px]">
                {VENTURES.map((v, idx) => (
                  <button
                    key={v.id}
                    type="button"
                    aria-label={`Show ${v.title}`}
                    onClick={() => setMobileIdx(idx)}
                    className={`h-[7px] rounded-full transition-all duration-300 ${
                      idx === mobileIdx
                        ? 'w-[34px] bg-[var(--secondary)]'
                        : 'w-[7px] bg-[var(--foreground)]/35'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() => onOpenVenturesModal(mobileVenture)}
                className="btn-primary min-h-[2.75rem] px-6 text-xs"
              >
                <span className="btn-label">View all</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

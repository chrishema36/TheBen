import { useEffect, useRef, useState } from 'react';
import { Play, ChevronLeft, ChevronRight } from 'lucide-react';
import { ERAS, type EraItem } from '../data/artistData';
import { GoldCardFrame } from './BrandMark';

export function ErasSection({
  onSelectEra,
  onHeroWipeChange,
}: {
  onSelectEra: (era: EraItem) => void;
  onHeroWipeChange: (wipe: number) => void;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [wipe, setWipe] = useState(0);
  const [trackProgress, setTrackProgress] = useState(0);
  const [mobileIdx, setMobileIdx] = useState(0);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      const el = stageRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const totalScrollable = Math.max(1, el.offsetHeight - vh);
      const scrolled = Math.min(totalScrollable, Math.max(0, -rect.top));

      const wipeRatio = Math.min(1, Math.max(0, scrolled / vh));
      setWipe(wipeRatio);
      onHeroWipeChange(wipeRatio);

      const trackRatio = Math.min(
        1,
        Math.max(0, (scrolled - vh * 0.65) / Math.max(1, totalScrollable - vh * 0.85))
      );
      setTrackProgress(trackRatio);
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
  }, [onHeroWipeChange]);

  const clipPolygon =
    wipe <= 0.002
      ? 'polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)'
      : wipe >= 0.995
        ? undefined
        : `polygon(0% ${(1 - wipe) * 112}%, 100% ${Math.max(
            -15,
            (1 - wipe) * 112 - 34 * Math.sin(wipe * Math.PI)
          )}%, 100% 100%, 0% 100%)`;

  const trackShiftPercent = trackProgress * 66;

  return (
    <section
      id="gallery"
      aria-label="Defining Eras"
      className="relative z-[2] lg:pointer-events-none"
    >
      {/* Desktop Sticky Scroll Stage */}
      <div
        ref={stageRef}
        className="pointer-events-none relative hidden lg:block lg:-mt-[100svh]"
        style={{ height: '620svh' }}
      >
        <div
          className={`sticky top-0 h-svh w-full overflow-hidden bg-[var(--background)] ${
            wipe < 0.08 ? 'pointer-events-none' : 'pointer-events-auto'
          }`}
          style={clipPolygon ? { clipPath: clipPolygon } : undefined}
        >
          {/* Dark Grain Surface Overlay */}
          <div className="tex-grain-dark pointer-events-none absolute inset-0 z-[1] opacity-85" />

          {/* Edge-to-edge Metallic Gold Header */}
          <div className="pointer-events-none relative z-[18] px-[var(--gutter)] pt-[clamp(3.25rem,7svh,5rem)]">
            <h2
              className="font-heading select-none text-center text-[length:clamp(3rem,14.5vw,18rem)] uppercase leading-[0.83] tracking-[-0.03em] text-transparent"
              style={{
                backgroundImage:
                  'linear-gradient(to bottom, var(--rich) 45%, color-mix(in srgb, var(--rich) 12%, transparent) 100%)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
              }}
            >
              DEFINING ERAS
            </h2>
          </div>

          {/* Scroll-Synced Horizontal Timeline Track + Ruler Lines */}
          <div
            className="absolute inset-y-0 left-0 z-[15] flex items-center will-change-transform"
            style={{
              width: '275vw',
              transform: `translate3d(-${trackShiftPercent}%, 0, 0)`,
            }}
          >
            {/* Faint Vertical Ruler Grid Backdrop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-center justify-between px-[3vw]"
              style={{
                maskImage:
                  'linear-gradient(transparent 0%, rgba(0,0,0,0.45) 40%, black 100%)',
                WebkitMaskImage:
                  'linear-gradient(transparent 0%, rgba(0,0,0,0.45) 40%, black 100%)',
              }}
            >
              {Array.from({ length: 26 }).map((_, idx) => {
                const isMajor = idx % 5 === 1;
                const eraForYear = ERAS[Math.floor(idx / 5)];
                return (
                  <div
                    key={idx}
                    className="relative flex h-full w-0 shrink-0 flex-col items-center justify-between"
                  >
                    {isMajor && eraForYear ? (
                      <>
                        <span className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-[var(--foreground)] opacity-[0.14]" />
                        <p className="font-heading absolute bottom-[12svh] left-1/2 -translate-x-1/2 whitespace-nowrap text-[length:clamp(54px,calc(9*var(--vu)),134px)] font-light leading-none tracking-[0.07em] text-[var(--foreground)] opacity-[0.11]">
                          {eraForYear.year}
                        </p>
                      </>
                    ) : idx % 2 === 0 ? (
                      <>
                        <span className="h-[2.5svh] w-px bg-[var(--foreground)] opacity-[0.18]" />
                        <span className="h-[2.5svh] w-px bg-[var(--foreground)] opacity-[0.18]" />
                        <span className="h-[2.5svh] w-px bg-[var(--foreground)] opacity-[0.18]" />
                      </>
                    ) : (
                      <span className="h-full w-px bg-[var(--foreground)] opacity-10" />
                    )}
                  </div>
                );
              })}
            </div>

            {/* 5 Diagonally Staggered Era Trading Cards */}
            <div className="relative z-20 flex w-full items-center justify-around px-[8vw] pt-[15svh]">
              {ERAS.map((era, idx) => {
                const verticalOffsets = [
                  '-translate-y-[4svh]',
                  'translate-y-[5svh]',
                  '-translate-y-[2svh]',
                  'translate-y-[6svh]',
                  '-translate-y-[3svh]',
                ];
                return (
                  <div
                    key={era.id}
                    className={`flex w-[clamp(14.5rem,17.5vw,19.5rem)] shrink-0 flex-col ${verticalOffsets[idx % verticalOffsets.length]}`}
                  >
                    <button
                      type="button"
                      onClick={() => onSelectEra(era)}
                      aria-label={`Play showcase for ${era.title}`}
                      className="group relative cursor-pointer text-left transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-2 focus:outline-none"
                    >
                      <GoldCardFrame
                        image={era.image}
                        alt={`${era.title} (${era.year})`}
                        badgeText={era.year}
                      />

                      <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                        <span className="flex size-14 items-center justify-center rounded-full border border-[#fff2b0]/60 bg-[#0b0b0a]/75 text-[var(--secondary)] backdrop-blur-md">
                          <Play className="ml-0.5 size-6 fill-current" />
                        </span>
                      </div>
                    </button>

                    <div className="mt-4">
                      <h3 className="font-mono text-[length:max(13px,calc(0.95*var(--vu)))] font-medium uppercase leading-[1.55] tracking-[0.12em] text-[var(--foreground)]">
                        {era.title}
                      </h3>
                      <p className="mt-1 font-mono text-[length:max(11px,calc(0.76*var(--vu)))] uppercase leading-[1.55] tracking-[0.15em] text-[var(--muted-foreground)] opacity-85">
                        {era.subtitle}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Subtle Era Counter */}
          <div className="pointer-events-none absolute bottom-[2rem] right-[var(--gutter)] z-20 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--muted-foreground)]">
            <span>{Math.min(5, Math.max(1, Math.round(trackProgress * 4) + 1))} / 5</span>
            <div className="h-[2px] w-20 overflow-hidden bg-white/15">
              <div
                className="h-full bg-[var(--secondary)] transition-all duration-150"
                style={{ width: `${Math.max(18, trackProgress * 100)}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile / Tablet Carousel View */}
      <div className="pointer-events-auto relative bg-[var(--background)] px-[var(--gutter)] py-[4.5rem] lg:hidden">
        <div className="tex-grain-dark pointer-events-none absolute inset-0 opacity-85" />
        <div className="relative z-10">
          <h2
            className="font-heading text-center text-[length:clamp(3.1rem,14vw,6rem)] uppercase leading-[0.85] tracking-[-0.03em] text-transparent"
            style={{
              backgroundImage:
                'linear-gradient(to bottom, var(--rich) 45%, color-mix(in srgb, var(--rich) 15%, transparent) 100%)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
            }}
          >
            DEFINING ERAS
          </h2>

          <div className="mt-8 flex flex-col items-center">
            <div className="relative w-full max-w-[20rem]">
              <button
                type="button"
                onClick={() => onSelectEra(ERAS[mobileIdx])}
                aria-label={`Explore ${ERAS[mobileIdx].title}`}
                className="group relative block w-full cursor-pointer"
              >
                <GoldCardFrame
                  image={ERAS[mobileIdx].image}
                  alt={ERAS[mobileIdx].title}
                  badgeText={ERAS[mobileIdx].year}
                />
                <span className="absolute bottom-5 right-5 flex size-11 items-center justify-center rounded-full bg-[var(--background)]/80 text-[var(--secondary)] backdrop-blur-sm">
                  <Play className="ml-0.5 size-5 fill-current" />
                </span>
              </button>

              <div className="mt-5 text-center">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--secondary)]">
                  {ERAS[mobileIdx].year} · {ERAS[mobileIdx].eraTag}
                </p>
                <h3 className="mt-1 font-mono text-base font-medium uppercase tracking-[0.12em] text-[var(--foreground)]">
                  {ERAS[mobileIdx].title}
                </h3>
                <p className="mt-1 font-mono text-xs uppercase tracking-[0.14em] text-[var(--muted-foreground)]">
                  {ERAS[mobileIdx].subtitle}
                </p>
              </div>
            </div>

            <div className="mt-7 flex items-center gap-4">
              <button
                type="button"
                onClick={() =>
                  setMobileIdx((prev) => (prev - 1 + ERAS.length) % ERAS.length)
                }
                aria-label="Previous era"
                className="flex size-9 items-center justify-center rounded-full border border-white/15 text-[var(--foreground)] transition hover:border-[var(--secondary)]"
              >
                <ChevronLeft className="size-4" />
              </button>

              <div className="flex items-center gap-2">
                {ERAS.map((era, idx) => (
                  <button
                    key={era.id}
                    type="button"
                    aria-label={`Show ${era.title}`}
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
                onClick={() => setMobileIdx((prev) => (prev + 1) % ERAS.length)}
                aria-label="Next era"
                className="flex size-9 items-center justify-center rounded-full border border-white/15 text-[var(--foreground)] transition hover:border-[var(--secondary)]"
              >
                <ChevronRight className="size-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

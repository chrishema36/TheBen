import type { CSSProperties } from 'react';
import { ARTIST_META, ERAS, type EraItem } from '../data/artistData';
import { GoldCardFrame, TheBenSignature } from './BrandMark';
import { HeroPortraitCanvas } from './HeroPortraitCanvas';

export function HeroSection({
  wipeProgress,
  onSelectEra,
}: {
  wipeProgress: number;
  onSelectEra: (era: EraItem) => void;
}) {
  const featuredEra = ERAS[0];
  const marqueeWords = Array.from({ length: 6 }, () => ARTIST_META.stageName);

  return (
    <section
      id="hero"
      aria-label="Hero"
      className="relative z-[1] h-svh w-full overflow-hidden bg-[var(--tint-3)] text-[var(--tint-2)] lg:sticky lg:top-0"
      style={{ '--jj-wipe': wipeProgress.toFixed(3) } as CSSProperties}
    >
      {/* Pebble Cream Texture + Ambient Light Overlay */}
      <div className="tex-pebble-cream pointer-events-none absolute inset-0 z-[1] opacity-90" />
      <div className="tex-light-soft pointer-events-none absolute inset-0 z-[5]" />

      {/* Dual Stacked Opposite Kinetic Watermark Marquee */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[calc(8.333%-6svh)] z-[2] flex h-[112svh] select-none flex-col gap-[2svh] overflow-hidden"
      >
        <div className="flex flex-[0_0_46svh] items-center overflow-hidden mix-blend-soft-light lg:flex-[0_0_55svh]">
          <div className="animate-marquee flex shrink-0 items-center gap-[6vw]">
            {[...marqueeWords, ...marqueeWords].map((word, idx) => (
              <span
                key={`r1-${idx}`}
                className="font-heading shrink-0 text-[length:36svh] uppercase leading-[0.8] tracking-[-0.02em] text-[var(--background)] opacity-35 sm:text-[length:50svh] lg:text-[length:72svh]"
              >
                {word}
              </span>
            ))}
          </div>
        </div>
        <div className="flex flex-[0_0_46svh] items-center overflow-hidden mix-blend-soft-light lg:flex-[0_0_55svh]">
          <div className="animate-marquee-reverse flex shrink-0 items-center gap-[6vw]">
            {[...marqueeWords, ...marqueeWords].map((word, idx) => (
              <span
                key={`r2-${idx}`}
                className="font-heading shrink-0 text-[length:36svh] uppercase leading-[0.8] tracking-[-0.02em] text-[var(--background)] opacity-35 sm:text-[length:50svh] lg:text-[length:72svh]"
              >
                {word}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Three.js WebGL Interactive Portrait Stage */}
      <HeroPortraitCanvas />

      {/* Left Floating Trading Card + Caption (Desktop) */}
      <div className="absolute left-[var(--gutter)] top-[44%] z-[7] hidden w-[clamp(9.5rem,13.6vw,13.25rem)] flex-col gap-[1.5rem] lg:flex xl:top-[47%]">
        <div className="flex items-end">
          <button
            type="button"
            onClick={() => onSelectEra(featuredEra)}
            aria-label={`Explore ${featuredEra.title}`}
            className="w-[clamp(6.75rem,10vw,9rem)] cursor-pointer transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-2 hover:scale-[1.03] focus:outline-none"
          >
            <GoldCardFrame
              image={featuredEra.image}
              alt={featuredEra.title}
              badgeText={featuredEra.year}
            />
          </button>
        </div>
        <p className="text-pretty text-[length:var(--text-body)] leading-[1.35] text-[var(--band-ink)]">
          {ARTIST_META.heroCardCaption}
        </p>
      </div>

      {/* Right Calligraphic Signature + Editorial Bio */}
      <div className="absolute bottom-[4.75rem] left-[var(--gutter)] right-[var(--gutter)] z-[7] flex max-w-[21rem] flex-col gap-[0.65rem] sm:bottom-[5rem] lg:bottom-auto lg:left-auto lg:right-[var(--gutter)] lg:top-[44%] lg:w-[clamp(10rem,13.8vw,13.5rem)] lg:max-w-none lg:gap-[1.5rem] xl:top-[47%]">
        <div className="hidden lg:block">
          <p
            aria-hidden="true"
            className="w-full -rotate-[8deg] whitespace-nowrap text-center text-[length:clamp(3rem,4.8vw,4.5rem)] leading-[1.05]"
            style={{
              color: 'color-mix(in srgb, var(--accent) 55%, var(--tint-2))',
            }}
          >
            <TheBenSignature />
          </p>
        </div>
        <p className="rounded-xl bg-[var(--tint-3)]/85 px-3.5 py-2.5 text-pretty text-[length:var(--text-body)] leading-[1.35] text-[var(--band-ink)] shadow-sm backdrop-blur-sm lg:rounded-none lg:bg-transparent lg:p-0 lg:shadow-none lg:backdrop-blur-none">
          {ARTIST_META.heroIntro}
        </p>
      </div>
    </section>
  );
}

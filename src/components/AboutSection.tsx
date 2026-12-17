import { useEffect, useRef, useState } from 'react';
import { ARTIST_META } from '../data/artistData';
import { DoubleQuoteMark } from './BrandMark';

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const total = Math.max(1, el.offsetHeight - vh);
      const scrolled = Math.min(total, Math.max(0, -rect.top));
      setProgress(scrolled / total);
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

  // Lines reveal sequentially from progress 0.08 to 0.72
  const getLineReveal = (lineIndex: number) => {
    const start = 0.06 + lineIndex * 0.19;
    const span = 0.22;
    return Math.min(1, Math.max(0, (progress - start) / span));
  };

  // Polaroids enter gently between 0.72 and 1.0
  const polaroidShift = Math.min(1, Math.max(0, (progress - 0.72) / 0.28));

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-label="Story"
      className="relative z-[3] bg-[var(--background)] text-[var(--foreground)]"
      style={{ height: '300lvh' }}
    >
      <div className="sticky top-0 flex h-lvh w-full flex-col items-center justify-center overflow-hidden px-[var(--gutter)]">
        {/* Centered Editorial Quote Reveal matching reference final_step_106.png */}
        <div className="relative z-10 flex flex-col items-center text-center">
          <DoubleQuoteMark className="h-[clamp(1.75rem,3.2vw,2.75rem)] w-auto text-[#8D897D]" />

          <h2 className="mt-[clamp(1.5rem,3.5svh,3rem)] flex flex-col items-center">
            {ARTIST_META.aboutLines.map((line, i) => {
              const reveal = getLineReveal(i);
              const clipRight = (1 - reveal) * 100;
              return (
                <span
                  key={line}
                  className="font-heading relative block whitespace-nowrap text-[length:clamp(2.4rem,calc(9.5*var(--vu)),9rem)] uppercase leading-[0.92] tracking-[-0.015em]"
                >
                  {/* Ghost baseline */}
                  <span className="block text-[#8D897D]/25">{line}</span>
                  {/* Wiped revealed ink matching reference warm taupe-bone */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 block text-[#B9B29F] transition-none"
                    style={{
                      clipPath: `inset(0 ${clipRight.toFixed(1)}% 0 0)`,
                    }}
                  >
                    {line}
                  </span>
                </span>
              );
            })}
          </h2>

          <p className="mt-[clamp(1.75rem,4svh,3rem)] max-w-[30em] text-pretty text-[length:var(--text-body)] leading-[1.6] text-[var(--foreground)]/85">
            {ARTIST_META.aboutSubcopy}
          </p>
        </div>

        {/* Transitioning Polaroids on exit into Ventures */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 hidden lg:block"
          style={{
            opacity: polaroidShift,
            transform: `translate3d(0, ${(1 - polaroidShift) * 18}vh, 0)`,
          }}
        >
          <div className="absolute bottom-[8svh] left-[5vw] w-[14vw] -rotate-[6deg] rounded-[2px] bg-[var(--primary)] p-[0.55rem] shadow-2xl">
            <img
              src="/images/guitar-studio-warm.webp"
              alt=""
              loading="lazy"
              decoding="async"
              className="aspect-[3/4] w-full object-cover"
            />
          </div>
          <div className="absolute right-[6vw] top-[14svh] w-[13vw] rotate-[5deg] rounded-[2px] bg-[var(--primary)] p-[0.55rem] shadow-2xl">
            <img
              src="/images/stage-arena-gold.webp"
              alt=""
              loading="lazy"
              decoding="async"
              className="aspect-[3/4] w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

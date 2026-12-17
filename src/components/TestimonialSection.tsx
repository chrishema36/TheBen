import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { ARTIST_META, POLAROIDS } from '../data/artistData';

export function TestimonialSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const quoteRef = useRef<HTMLHeadingElement>(null);
  const [joinDark, setJoinDark] = useState(0);
  const [quoteVisible, setQuoteVisible] = useState(false);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const progress = Math.min(
        1,
        Math.max(0, (vh * 0.45 - rect.top) / Math.max(1, el.offsetHeight * 0.52))
      );
      setJoinDark(progress);
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => {
    const q = quoteRef.current;
    if (!q) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setQuoteVisible(true);
        }
      },
      { threshold: 0.2 }
    );
    io.observe(q);
    return () => io.disconnect();
  }, []);

  const words = ARTIST_META.testimonialQuote.split(' ');

  return (
    <section
      id="testimonial"
      ref={sectionRef}
      aria-label="Live Energy"
      className="relative z-[6] overflow-hidden pt-[clamp(5rem,12svh,9rem)] pb-[clamp(6rem,14svh,10rem)]"
      style={
        {
          '--join-dark': joinDark.toFixed(3),
          backgroundColor: `color-mix(in srgb, var(--background) ${(joinDark * 100).toFixed(1)}%, var(--tint-3))`,
          color: `color-mix(in srgb, var(--primary) ${(joinDark * 100).toFixed(1)}%, var(--tint-2))`,
        } as CSSProperties
      }
    >
      {/* Smooth pebble to leather transition */}
      <div
        className="tex-pebble-cream pointer-events-none absolute inset-0 z-[1]"
        style={{ opacity: Math.max(0.08, 0.85 - joinDark * 0.72) }}
      />

      {/* Giant Centered Arena Quote */}
      <div className="relative z-10 mx-auto w-[var(--container)] text-center">
        <h2
          ref={quoteRef}
          className="font-heading mx-auto flex max-w-[8.8em] flex-wrap items-center justify-center gap-x-[0.22em] text-[length:clamp(3.1rem,9.8vw,8.75rem)] uppercase leading-[0.9] tracking-[-0.02em]"
        >
          {words.map((word, idx) => (
            <span key={`${word}-${idx}`} className="inline-block overflow-hidden">
              <span
                className="inline-block transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                style={{
                  transitionDelay: `${idx * 45}ms`,
                  transform: quoteVisible ? 'translateY(0%)' : 'translateY(110%)',
                }}
              >
                {word}
              </span>
            </span>
          ))}
        </h2>
      </div>

      {/* Endless Pure Border-Only Cream Polaroid Marquee matching reference */}
      <div className="relative z-10 -mt-[1.5rem] overflow-hidden pb-[2rem] pt-[3.5rem] [--pw:52vw] sm:[--pw:38vw] lg:-mt-[clamp(2rem,5vw,5rem)] lg:pt-[5rem] lg:[--pw:24vw]">
        <div className="animate-polaroid-marquee flex w-max items-start gap-[clamp(1.25rem,3vw,2.75rem)]">
          {[...POLAROIDS, ...POLAROIDS].map((item, idx) => (
            <div
              key={`${item.id}-${idx}`}
              className="shrink-0 transition-transform duration-500 hover:z-20 hover:scale-[1.04]"
              style={{
                width: `calc(var(--pw) * ${item.widthScale})`,
                paddingTop: `calc(var(--pw) * ${item.topOffset})`,
              }}
            >
              <figure
                title={item.caption}
                className="rounded-[2px] bg-[var(--primary)] p-[0.5rem]"
                style={{
                  transform: `rotate(${item.rotation}deg)`,
                  boxShadow:
                    '0 1.25rem 2.5rem color-mix(in srgb, var(--tint-2) 28%, transparent)',
                }}
              >
                <img
                  src={item.image}
                  alt={item.caption}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[3/4] w-full object-cover"
                />
              </figure>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

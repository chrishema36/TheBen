import { useEffect, useRef, useState } from 'react';
import { ARTIST_META } from '../data/artistData';
import {
  InstagramIcon,
  SpotifyIcon,
  TheBenCrest,
  TheBenSignature,
  XIcon,
  YouTubeIcon,
} from './BrandMark';
import { NAV_ITEMS } from './Navbar';

export function FooterSection({
  onNavigate,
  onOpenTour,
  onOpenBooking,
  onOpenStore,
}: {
  onNavigate: (sectionId: string) => void;
  onOpenTour: () => void;
  onOpenBooking: () => void;
  onOpenStore: () => void;
}) {
  const footerRef = useRef<HTMLElement>(null);
  const [sigDrawn, setSigDrawn] = useState(false);

  useEffect(() => {
    const el = footerRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setSigDrawn(true);
        }
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <footer
      id="footer"
      ref={footerRef}
      aria-label="Footer and Contact"
      className="relative z-[7] flex min-h-[44rem] w-full flex-col justify-between overflow-hidden bg-[var(--background)] text-[var(--foreground)] lg:h-svh"
    >
      <div className="tex-leather-dark pointer-events-none absolute inset-0 z-[1] opacity-85" />

      {/* Right Full-Bleed Vertical Stage Photo (Desktop 25%) */}
      <div className="pointer-events-none absolute inset-y-0 right-0 z-[2] hidden w-[25%] overflow-hidden lg:block">
        <img
          src="/images/stage-arena-gold.webp"
          alt="The Ben live arena spotlight"
          loading="lazy"
          decoding="async"
          className="size-full object-cover object-center opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--background)] via-transparent to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--background)]/75 via-transparent to-[var(--background)]/40" />
      </div>

      {/* Left Floating Frosted Glass Navigation Card (Desktop) */}
      <aside
        aria-label="Footer navigation card"
        className="absolute bottom-[1rem] left-[1rem] top-[4.75rem] z-20 hidden w-[19.375rem] flex-col rounded-[1rem] border border-[color-mix(in_srgb,var(--foreground)_16%,transparent)] bg-[color-mix(in_srgb,var(--card)_42%,transparent)] p-[1.5rem] text-[var(--card-foreground)] backdrop-blur-[18px] backdrop-saturate-[1.4] lg:flex"
        style={{
          boxShadow:
            'inset 0 1px 0 color-mix(in_srgb, var(--foreground) 18%, transparent), 0 1.5rem 3rem -1rem rgba(0, 0, 0, 0.5)',
        }}
      >
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('hero');
          }}
          aria-label="Scroll to top"
          className="inline-block w-fit text-[var(--foreground)] transition-transform duration-300 hover:scale-105"
        >
          <TheBenCrest className="h-[2.5rem] w-[2.15rem] opacity-85" />
        </a>

        <ul className="my-auto flex flex-col">
          {NAV_ITEMS.map((item) => (
            <li key={item.sectionId}>
              <a
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.sectionId);
                }}
                className="font-heading group relative inline-block text-[length:clamp(1.35rem,1.8vw,1.65rem)] uppercase leading-[1.68] tracking-[-0.01em] text-[var(--card-foreground)]/90 transition-colors duration-300 hover:text-[var(--secondary)]"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-auto">
          <div className="mb-3.5 flex items-end justify-between gap-3">
            <img
              src="/images/theben-cutout.webp"
              alt="The Ben portrait"
              loading="lazy"
              decoding="async"
              className="h-[4.1rem] w-[4.5rem] rounded-md object-contain object-bottom"
            />
            <div className="flex items-center gap-3.5 pb-1">
              <a
                href={ARTIST_META.socials.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram @theben3"
                className="text-[var(--card-foreground)]/75 transition-colors hover:text-[var(--secondary)]"
              >
                <InstagramIcon className="size-[1.2rem]" />
              </a>
              <a
                href={ARTIST_META.socials.x}
                target="_blank"
                rel="noreferrer"
                aria-label="X @TheBen250"
                className="text-[var(--card-foreground)]/75 transition-colors hover:text-[var(--secondary)]"
              >
                <XIcon className="size-[1.2rem]" />
              </a>
              <a
                href={ARTIST_META.socials.youtube}
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube @TheBen3"
                className="text-[var(--card-foreground)]/75 transition-colors hover:text-[var(--secondary)]"
              >
                <YouTubeIcon className="size-[1.2rem]" />
              </a>
              <a
                href={ARTIST_META.socials.spotify}
                target="_blank"
                rel="noreferrer"
                aria-label="Spotify The Ben"
                className="text-[var(--card-foreground)]/75 transition-colors hover:text-[var(--secondary)]"
              >
                <SpotifyIcon className="size-[1.2rem]" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-[1fr_auto] gap-y-1.5 border-t border-[var(--card-foreground)]/20 pt-[0.9rem] text-[length:var(--text-small)] text-[var(--card-foreground)]/70">
            <button
              type="button"
              onClick={onOpenStore}
              className="cursor-pointer text-left text-[var(--secondary)] underline decoration-[var(--secondary)]/40 underline-offset-2 hover:text-[var(--primary)]"
            >
              Official Store
            </button>
            <button
              type="button"
              onClick={onOpenTour}
              className="cursor-pointer text-right text-[var(--secondary)] underline decoration-[var(--secondary)]/40 underline-offset-2 hover:text-[var(--primary)]"
            >
              Tour &amp; VIP
            </button>
            <span>© 2026 {ARTIST_META.stageName}</span>
            <button
              type="button"
              onClick={onOpenBooking}
              className="cursor-pointer text-right underline decoration-white/30 underline-offset-2 hover:text-[var(--secondary)]"
            >
              Booking &amp; EPK
            </button>
          </div>
        </div>
      </aside>

      {/* Center Stage Headline, Signature & Primary Gold Pill CTA */}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-[var(--gutter)] py-[5rem] text-center lg:pl-[21rem] lg:pr-[26%]">
        <TheBenSignature
          isSvgStroke
          drawn={sigDrawn}
          className="mb-4 h-auto w-[clamp(7rem,12vw,11rem)] text-[var(--accent)]"
        />

        <h2 className="font-heading text-[length:clamp(3.25rem,8.4vw,8rem)] uppercase leading-[0.83] tracking-[-0.02em] text-[var(--primary)] lg:max-w-[7.8em]">
          {ARTIST_META.footerHeadline}
        </h2>

        <div className="mt-[2rem] flex flex-wrap items-center justify-center gap-3.5 lg:mt-[3rem]">
          <a
            href="#gallery"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('gallery');
            }}
            className="btn-primary min-h-[3.75rem] w-[13rem] text-[1rem] lg:min-h-[5rem] lg:w-[15.5rem] lg:text-[1.15rem]"
          >
            <span className="btn-label">{ARTIST_META.footerCtaLabel}</span>
          </a>

          <button
            type="button"
            onClick={onOpenStore}
            className="inline-flex min-h-[3.75rem] cursor-pointer items-center justify-center rounded-full border border-[var(--secondary)]/55 px-6 text-xs font-bold uppercase tracking-[0.08em] text-[var(--secondary)] transition hover:bg-[var(--secondary)] hover:text-[#12110f] lg:min-h-[5rem] lg:px-7 lg:text-sm"
          >
            Shop · Vinyl · VIP
          </button>

          <button
            type="button"
            onClick={onOpenBooking}
            className="inline-flex min-h-[3.75rem] cursor-pointer items-center justify-center rounded-full border border-white/25 px-6 text-xs font-bold uppercase tracking-[0.08em] text-[var(--foreground)] transition hover:border-[var(--secondary)] hover:text-[var(--secondary)] lg:min-h-[5rem] lg:px-7 lg:text-sm"
          >
            Booking &amp; EPK
          </button>
        </div>
      </div>

      {/* Mobile Footer Meta Bar */}
      <div className="relative z-10 border-t border-white/10 px-[var(--gutter)] pb-20 pt-6 lg:hidden">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-3">
            <TheBenCrest className="h-7 w-6 text-[var(--secondary)]" />
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--muted-foreground)]">
              © 2026 {ARTIST_META.stageName} · {ARTIST_META.handle}
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 font-mono text-xs uppercase tracking-[0.12em]">
            <button
              type="button"
              onClick={onOpenStore}
              className="cursor-pointer text-[var(--secondary)] underline"
            >
              Official Store
            </button>
            <button
              type="button"
              onClick={onOpenTour}
              className="cursor-pointer text-[var(--secondary)] underline"
            >
              Tour &amp; VIP
            </button>
            <button
              type="button"
              onClick={onOpenBooking}
              className="cursor-pointer text-[var(--foreground)] underline"
            >
              Booking &amp; EPK
            </button>
          </div>

          <div className="flex items-center gap-5">
            <a
              href={ARTIST_META.socials.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="text-[var(--foreground)]/80 hover:text-[var(--secondary)]"
            >
              <InstagramIcon className="size-5" />
            </a>
            <a
              href={ARTIST_META.socials.x}
              target="_blank"
              rel="noreferrer"
              aria-label="X"
              className="text-[var(--foreground)]/80 hover:text-[var(--secondary)]"
            >
              <XIcon className="size-5" />
            </a>
            <a
              href={ARTIST_META.socials.youtube}
              target="_blank"
              rel="noreferrer"
              aria-label="YouTube"
              className="text-[var(--foreground)]/80 hover:text-[var(--secondary)]"
            >
              <YouTubeIcon className="size-5" />
            </a>
            <a
              href={ARTIST_META.socials.spotify}
              target="_blank"
              rel="noreferrer"
              aria-label="Spotify"
              className="text-[var(--foreground)]/80 hover:text-[var(--secondary)]"
            >
              <SpotifyIcon className="size-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

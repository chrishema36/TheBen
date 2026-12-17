import React, { useEffect, useState } from 'react';
import { ShoppingBag } from 'lucide-react';
import { ARTIST_META } from '../data/artistData';
import {
  InstagramIcon,
  SpotifyIcon,
  TheBenCrest,
  XIcon,
  YouTubeIcon,
} from './BrandMark';

export interface NavItem {
  label: string;
  href: string;
  sectionId: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#hero', sectionId: 'hero' },
  { label: 'Music', href: '#gallery', sectionId: 'gallery' },
  { label: 'Story', href: '#about', sectionId: 'about' },
  { label: 'Ventures', href: '#services', sectionId: 'services' },
  { label: 'Giving', href: '#cta', sectionId: 'cta' },
  { label: 'Live', href: '#testimonial', sectionId: 'testimonial' },
  { label: 'Contact', href: '#footer', sectionId: 'footer' },
];

export function Navbar({
  onNavigate,
  activeSection,
  onOpenTour,
  onOpenBooking,
  onOpenCatalog,
  onOpenStore,
  onOpenCart,
  cartCount,
}: {
  onNavigate: (sectionId: string) => void;
  activeSection: string;
  onOpenTour: () => void;
  onOpenBooking: () => void;
  onOpenCatalog: () => void;
  onOpenStore: () => void;
  onOpenCart: () => void;
  cartCount: number;
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleLinkClick = (e: React.MouseEvent, sectionId: string) => {
    e.preventDefault();
    setMenuOpen(false);
    setTimeout(() => onNavigate(sectionId), 140);
  };

  return (
    <>
      <nav
        aria-label="Main"
        className="pointer-events-none fixed inset-x-0 top-0 z-50 flex items-center justify-between px-[var(--gutter)] py-[1.25rem] text-[#EFECE6] mix-blend-difference"
      >
        <a
          href="#hero"
          onClick={(e) => handleLinkClick(e, 'hero')}
          aria-label="The Ben Home"
          className="pointer-events-auto flex items-center transition-transform duration-300 hover:scale-105"
        >
          <TheBenCrest className="h-[2.45rem] w-[2.1rem]" />
        </a>

        <a
          href="#hero"
          onClick={(e) => handleLinkClick(e, 'hero')}
          className="pointer-events-auto font-heading text-[length:clamp(1.25rem,1.6vw,1.6rem)] uppercase leading-[0.9] tracking-[0.02em] whitespace-nowrap"
        >
          {ARTIST_META.stageName}
        </a>

        <div className="pointer-events-auto flex items-center gap-2">
          {cartCount > 0 && (
            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Open shopping bag (${cartCount} items)`}
              className="flex cursor-pointer items-center gap-1.5 rounded-full border border-current px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.08em] transition hover:opacity-75"
            >
              <ShoppingBag className="size-3.5" />
              <span>{cartCount}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            className="relative flex size-[3rem] cursor-pointer flex-col items-center justify-center gap-[5px] focus:outline-none"
          >
            <span
              className={`block h-[0.25rem] w-[1.75rem] bg-current transition-all duration-300 ${
                menuOpen
                  ? 'translate-y-[4.5px] rotate-45 skew-x-0'
                  : 'translate-x-[3px] -skew-x-[35deg]'
              }`}
            />
            <span
              className={`block h-[0.25rem] w-[1.75rem] bg-current transition-all duration-300 ${
                menuOpen
                  ? '-translate-y-[4.5px] -rotate-45 skew-x-0'
                  : '-translate-x-[3px] -skew-x-[35deg]'
              }`}
            />
          </button>
        </div>
      </nav>

      {/* Fullscreen Menu Dialog Overlay */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Navigation Menu"
        data-lenis-prevent
        className={`fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-[var(--background)] px-[var(--gutter)] pb-[2rem] pt-[5.75rem] text-[var(--foreground)] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          menuOpen
            ? 'pointer-events-auto opacity-100'
            : 'pointer-events-none opacity-0'
        }`}
      >
        <div className="tex-leather-dark pointer-events-none absolute inset-0 opacity-75" />

        <div className="relative z-10 my-auto flex flex-col items-center justify-center gap-[0.1rem]">
          {NAV_ITEMS.map((item, idx) => {
            const isActive = activeSection === item.sectionId;
            return (
              <a
                key={item.sectionId}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.sectionId)}
                style={{
                  transitionDelay: menuOpen ? `${idx * 35}ms` : '0ms',
                }}
                className={`font-heading text-[length:clamp(2.15rem,6.2svh,4.5rem)] uppercase leading-[0.94] tracking-[-0.02em] transition-all duration-300 hover:scale-[1.03] hover:text-[var(--primary)] ${
                  menuOpen ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
                } ${isActive ? 'text-[var(--primary)]' : 'text-[var(--muted-foreground)]'}`}
              >
                {item.label}
              </a>
            );
          })}

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                setTimeout(onOpenStore, 120);
              }}
              className="cursor-pointer rounded-full bg-[var(--secondary)] px-5 py-2 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#12110f] transition hover:bg-[var(--primary)]"
            >
              Shop · Vinyl · VIP
            </button>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                setTimeout(onOpenCatalog, 120);
              }}
              className="cursor-pointer rounded-full border border-white/25 px-5 py-2 font-mono text-xs uppercase tracking-[0.14em] text-[var(--foreground)] transition hover:border-[var(--secondary)] hover:text-[var(--secondary)]"
            >
              Catalog &amp; Credits
            </button>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                setTimeout(onOpenTour, 120);
              }}
              className="cursor-pointer rounded-full border border-[var(--secondary)]/50 px-5 py-2 font-mono text-xs uppercase tracking-[0.14em] text-[var(--secondary)] transition hover:bg-[var(--secondary)] hover:text-[#12110f]"
            >
              Tour &amp; Fan Wall
            </button>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                setTimeout(onOpenBooking, 120);
              }}
              className="cursor-pointer rounded-full border border-white/25 px-5 py-2 font-mono text-xs uppercase tracking-[0.14em] text-[var(--foreground)] transition hover:border-[var(--secondary)] hover:text-[var(--secondary)]"
            >
              Booking &amp; EPK
            </button>
          </div>
        </div>

        <div className="relative z-10 mt-6 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-5 sm:flex-row">
          <div className="flex items-center gap-5">
            <a
              href={ARTIST_META.socials.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="text-[var(--foreground)]/75 transition-colors hover:text-[var(--secondary)]"
            >
              <InstagramIcon className="size-[1.35rem]" />
            </a>
            <a
              href={ARTIST_META.socials.x}
              target="_blank"
              rel="noreferrer"
              aria-label="X"
              className="text-[var(--foreground)]/75 transition-colors hover:text-[var(--secondary)]"
            >
              <XIcon className="size-[1.35rem]" />
            </a>
            <a
              href={ARTIST_META.socials.youtube}
              target="_blank"
              rel="noreferrer"
              aria-label="YouTube"
              className="text-[var(--foreground)]/75 transition-colors hover:text-[var(--secondary)]"
            >
              <YouTubeIcon className="size-[1.35rem]" />
            </a>
            <a
              href={ARTIST_META.socials.spotify}
              target="_blank"
              rel="noreferrer"
              aria-label="Spotify"
              className="text-[var(--foreground)]/75 transition-colors hover:text-[var(--secondary)]"
            >
              <SpotifyIcon className="size-[1.35rem]" />
            </a>
          </div>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--muted-foreground)]">
            © 2026 {ARTIST_META.stageName} · {ARTIST_META.handle} · Kigali
          </p>
        </div>
      </div>
    </>
  );
}

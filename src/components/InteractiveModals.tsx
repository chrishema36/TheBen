import { useEffect, useMemo, useState } from 'react';
import {
  Award,
  Calendar,
  Check,
  Copy,
  Download,
  ExternalLink,
  Heart,
  History,
  MapPin,
  MessageSquarePlus,
  Music2,
  Play,
  Search,
  Send,
  ShoppingBag,
  Sparkles,
  Ticket,
  Video,
} from 'lucide-react';
import {
  ARTIST_META,
  AWARDS,
  FULL_CATALOG,
  INITIAL_FAN_NOTES,
  TIMELINE_MILESTONES,
  TOUR_EVENTS,
  VENTURES,
  formatCurrency,
  type CartItem,
  type CatalogEntry,
  type CurrencyCode,
  type EraItem,
  type FanNote,
  type VentureItem,
} from '../data/artistData';
import {
  GoldCardFrame,
  InstagramIcon,
  SpotifyIcon,
  YouTubeIcon,
} from './BrandMark';
import { EditorialModal } from './EditorialModal';

export function EraModal({
  era,
  onClose,
  onOpenCatalog,
  currency,
  onCurrencyChange,
  onAddToCart,
}: {
  era: EraItem | null;
  onClose: () => void;
  onOpenCatalog: () => void;
  currency: CurrencyCode;
  onCurrencyChange: (c: CurrencyCode) => void;
  onAddToCart: (item: Omit<CartItem, 'quantity'>) => void;
}) {
  const [activeTrackIdx, setActiveTrackIdx] = useState(0);
  const [copied, setCopied] = useState(false);
  const [showVideo, setShowVideo] = useState(false);
  const [addedPack, setAddedPack] = useState(false);

  useEffect(() => {
    setActiveTrackIdx(0);
    setCopied(false);
    setShowVideo(false);
    setAddedPack(false);
  }, [era?.id]);

  if (!era) return null;

  const activeTrack = era.tracks[activeTrackIdx] ?? era.tracks[0];
  const activeVideoId = activeTrack?.youtubeId ?? era.youtubeId;

  const handleCopyTrack = () => {
    const shareText = `The Ben — ${activeTrack.title} (${era.title}, ${era.year}) · Listen on Spotify: ${era.spotifyUrl}`;
    navigator.clipboard?.writeText(shareText).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <EditorialModal
      open={Boolean(era)}
      onClose={onClose}
      ariaLabel={`${era.title} showcase`}
      eyebrow={`${era.year} · ${era.eraTag}`}
      title={era.title}
      maxWidth="max-w-5xl"
      currency={currency}
      onCurrencyChange={onCurrencyChange}
      footer={
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={era.spotifyUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[2.6rem] items-center gap-2 rounded-full border border-white/20 px-4 text-xs font-semibold uppercase tracking-[0.06em] text-[var(--foreground)] transition hover:border-[var(--secondary)] hover:text-[var(--secondary)]"
            >
              <SpotifyIcon className="size-4" />
              Spotify
            </a>
            <a
              href={era.youtubeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[2.6rem] items-center gap-2 rounded-full border border-white/20 px-4 text-xs font-semibold uppercase tracking-[0.06em] text-[var(--foreground)] transition hover:border-[var(--secondary)] hover:text-[var(--secondary)]"
            >
              <YouTubeIcon className="size-4" />
              YouTube
            </a>
            <a
              href={era.appleMusicUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[2.6rem] items-center gap-2 rounded-full border border-white/20 px-4 text-xs font-semibold uppercase tracking-[0.06em] text-[var(--foreground)] transition hover:border-[var(--secondary)] hover:text-[var(--secondary)]"
            >
              Apple Music
              <ExternalLink className="size-3.5" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => {
              onAddToCart({
                key: `era-${era.id}`,
                id: era.id,
                title: `${era.title} — Lossless Digital Era Pack`,
                variant: `${era.year} · 24-bit WAV + Booklet`,
                kind: 'Digital',
                priceUsd: era.digitalPriceUsd,
                image: era.image,
              });
              setAddedPack(true);
              setTimeout(() => setAddedPack(false), 1800);
            }}
            className="btn-primary min-h-[2.75rem] px-6 text-xs"
          >
            <span className="btn-label flex items-center gap-2">
              {addedPack ? <Check className="size-4" /> : <ShoppingBag className="size-3.5" />}
              {addedPack
                ? 'Added Era Pack'
                : `Own Lossless Era · ${formatCurrency(era.digitalPriceUsd, currency)}`}
            </span>
          </button>
        </div>
      }
    >
      <div className="grid grid-cols-1 gap-8 md:grid-cols-[17.5rem_1fr]">
        {/* Left Metallic Gold Card OR Embedded Video Showcase */}
        <div className="mx-auto flex w-full max-w-[17.5rem] flex-col gap-3">
          {showVideo && activeVideoId ? (
            <div className="relative aspect-[9/13] w-full overflow-hidden rounded-[4px] border border-[var(--secondary)]/55 bg-black shadow-2xl">
              <iframe
                title={`The Ben — ${activeTrack?.title ?? era.title}`}
                src={`https://www.youtube-nocookie.com/embed/${activeVideoId}?autoplay=1`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="size-full border-0"
              />
            </div>
          ) : (
            <GoldCardFrame image={era.image} alt={era.title} badgeText={era.year} />
          )}

          {activeVideoId && (
            <button
              type="button"
              onClick={() => setShowVideo((v) => !v)}
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[var(--secondary)]/50 bg-[var(--secondary)]/12 px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--secondary)] transition hover:bg-[var(--secondary)] hover:text-[#12110f]"
            >
              <Video className="size-3.5" />
              {showVideo ? 'Show Gold Card Cover' : 'Play Official Video'}
            </button>
          )}
        </div>

        {/* Right Era Context & Tracklist */}
        <div className="flex flex-col">
          <p className="font-mono text-xs uppercase tracking-[0.15em] text-[var(--secondary)]">
            {era.subtitle}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[var(--foreground)]/90 sm:text-base">
            {era.description}
          </p>

          <div className="mt-6">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--muted-foreground)]">
                <Music2 className="size-3.5 text-[var(--secondary)]" />
                Defining Tracks ({era.tracks.length})
              </p>
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenCatalog();
                  }}
                  className="cursor-pointer font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--foreground)]/80 hover:text-[var(--secondary)]"
                >
                  Open Full Vault →
                </button>
                <button
                  type="button"
                  onClick={handleCopyTrack}
                  className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--secondary)] hover:underline"
                >
                  {copied ? <Check className="size-3" /> : <Copy className="size-3" />}
                  {copied ? 'Copied' : 'Share Track'}
                </button>
              </div>
            </div>

            <ul className="divide-y divide-white/10 rounded-[4px] border border-white/12 bg-[#141311]">
              {era.tracks.map((track, idx) => {
                const selected = idx === activeTrackIdx;
                return (
                  <li key={track.title}>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveTrackIdx(idx);
                        if (track.youtubeId) setShowVideo(true);
                      }}
                      className={`flex w-full cursor-pointer items-center justify-between px-4 py-3 text-left transition ${
                        selected ? 'bg-[var(--secondary)]/14' : 'hover:bg-white/[0.04]'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`flex size-6 shrink-0 items-center justify-center rounded-full font-mono text-[11px] ${
                            selected
                              ? 'bg-[var(--secondary)] text-[#12110f]'
                              : 'bg-white/10 text-[var(--muted-foreground)]'
                          }`}
                        >
                          {selected ? <Play className="size-3 fill-current" /> : idx + 1}
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-[var(--primary)]">
                            {track.title}
                          </p>
                          {(track.note || track.producer) && (
                            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--secondary)]">
                              {[track.note, track.producer ? `Prod. ${track.producer}` : '']
                                .filter(Boolean)
                                .join(' · ')}
                            </p>
                          )}
                        </div>
                      </div>
                      <span className="font-mono text-xs text-[var(--muted-foreground)]">
                        {track.duration}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </EditorialModal>
  );
}

export function CatalogModal({
  open,
  onClose,
  currency,
  onCurrencyChange,
  onAddToCart,
}: {
  open: boolean;
  onClose: () => void;
  currency: CurrencyCode;
  onCurrencyChange: (c: CurrencyCode) => void;
  onAddToCart: (item: Omit<CartItem, 'quantity'>) => void;
}) {
  const [query, setQuery] = useState('');
  const [filterType, setFilterType] = useState<'All' | CatalogEntry['type']>('All');
  const [videoPreview, setVideoPreview] = useState<CatalogEntry | null>(null);
  const [addedId, setAddedId] = useState<string | null>(null);

  useEffect(() => {
    if (!open) {
      setVideoPreview(null);
      setAddedId(null);
    }
  }, [open]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FULL_CATALOG.filter((entry) => {
      if (filterType !== 'All' && entry.type !== filterType) return false;
      if (!q) return true;
      return (
        entry.title.toLowerCase().includes(q) ||
        entry.year.includes(q) ||
        (entry.featuredArtists?.toLowerCase().includes(q) ?? false) ||
        (entry.producer?.toLowerCase().includes(q) ?? false) ||
        (entry.milestone?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [query, filterType]);

  return (
    <EditorialModal
      open={open}
      onClose={onClose}
      ariaLabel="Full Discography and Producer Credits Vault"
      eyebrow="2007 – 2026 Anthology · Credits & Collaborations"
      title="Discography Vault"
      currency={currency}
      onCurrencyChange={onCurrencyChange}
    >
      {/* Career Highlights Strip */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {ARTIST_META.careerStats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-[4px] border border-white/12 bg-[#141311] p-3.5"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--secondary)]">
              {stat.label}
            </p>
            <p className="font-heading mt-1 text-2xl uppercase text-[var(--primary)]">
              {stat.value}
            </p>
            <p className="mt-0.5 text-[11px] text-[var(--muted-foreground)]">
              {stat.note}
            </p>
          </div>
        ))}
      </div>

      {/* Optional Active Official Video Frame */}
      {videoPreview?.youtubeId && (
        <div className="mt-5 overflow-hidden rounded-[4px] border border-[var(--secondary)]/50 bg-black">
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--secondary)]">
              Now Watching · {videoPreview.title} ({videoPreview.year})
            </span>
            <button
              type="button"
              onClick={() => setVideoPreview(null)}
              className="cursor-pointer font-mono text-xs text-[var(--muted-foreground)] hover:text-[var(--primary)]"
            >
              Close Player ✕
            </button>
          </div>
          <div className="aspect-video w-full">
            <iframe
              title={videoPreview.title}
              src={`https://www.youtube-nocookie.com/embed/${videoPreview.youtubeId}?autoplay=1`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="size-full border-0"
            />
          </div>
        </div>
      )}

      {/* Search & Filter Toolbar */}
      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 sm:max-w-sm">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[var(--muted-foreground)]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search song, producer (Element, Lick Lick, Pastor P)..."
            className="w-full rounded-full border border-white/15 bg-[#141311] py-2 pl-10 pr-4 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)]/70 focus:border-[var(--secondary)] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(
            ['All', 'Album / LP', 'Solo Hit', 'East Africa Collab', 'PressOne Classic'] as const
          ).map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setFilterType(type)}
              className={`cursor-pointer rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.1em] transition ${
                filterType === type
                  ? 'bg-[var(--secondary)] font-bold text-[#12110f]'
                  : 'border border-white/15 text-[var(--foreground)]/75 hover:border-white/40'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Catalog List */}
      <div className="mt-5 divide-y divide-white/10 rounded-[4px] border border-white/12 bg-[#141311]">
        {results.length === 0 ? (
          <p className="p-8 text-center text-sm text-[var(--muted-foreground)]">
            No matching tracks or credits found for &ldquo;{query}&rdquo;.
          </p>
        ) : (
          results.map((item) => {
            const isAdded = addedId === item.id;
            return (
              <div
                key={item.id}
                className="flex flex-col justify-between gap-3 p-4 transition hover:bg-white/[0.03] sm:flex-row sm:items-center"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-sm bg-[var(--secondary)]/15 px-2 py-0.5 font-mono text-[10px] font-bold text-[var(--secondary)]">
                      {item.year}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--muted-foreground)]">
                      {item.type}
                    </span>
                  </div>
                  <h4 className="mt-1 text-base font-bold text-[var(--primary)]">
                    {item.title}
                    {item.featuredArtists && (
                      <span className="font-normal text-[var(--foreground)]/75">
                        {' '}
                        · ft. {item.featuredArtists}
                      </span>
                    )}
                  </h4>
                  {(item.producer || item.director || item.milestone) && (
                    <p className="mt-1 text-xs text-[var(--muted-foreground)]">
                      {[
                        item.producer ? `Prod. ${item.producer}` : '',
                        item.director ? `Dir. ${item.director}` : '',
                        item.milestone ?? '',
                      ]
                        .filter(Boolean)
                        .join(' · ')}
                    </p>
                  )}
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-2">
                  {item.youtubeId && (
                    <button
                      type="button"
                      onClick={() => setVideoPreview(item)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[var(--secondary)] px-3.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#12110f] transition hover:opacity-90"
                    >
                      <Play className="size-3 fill-current" />
                      Video
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      onAddToCart({
                        key: `cat-${item.id}`,
                        id: item.id,
                        title: `${item.title} (24-bit WAV)`,
                        variant: `${item.year} · Direct Digital Master`,
                        kind: 'Digital',
                        priceUsd: item.digitalPriceUsd,
                        image: '/images/guitar-studio-warm.webp',
                      });
                      setAddedId(item.id);
                      setTimeout(() => setAddedId(null), 1500);
                    }}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--secondary)]/45 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--secondary)] transition hover:bg-[var(--secondary)] hover:text-[#12110f]"
                  >
                    {isAdded ? <Check className="size-3" /> : <ShoppingBag className="size-3" />}
                    {isAdded ? 'Added' : formatCurrency(item.digitalPriceUsd, currency)}
                  </button>
                  <a
                    href={item.spotifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-white/20 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--foreground)] transition hover:border-[var(--secondary)] hover:text-[var(--secondary)]"
                  >
                    Stream
                    <ExternalLink className="size-3" />
                  </a>
                </div>
              </div>
            );
          })
        )}
      </div>
    </EditorialModal>
  );
}

export function VenturesModal({
  open,
  initialVenture,
  onClose,
}: {
  open: boolean;
  initialVenture?: VentureItem;
  onClose: () => void;
}) {
  return (
    <EditorialModal
      open={open}
      onClose={onClose}
      ariaLabel="All Ventures and Career Pillars"
      eyebrow={`${ARTIST_META.stageName} · ${ARTIST_META.handle}`}
      title="Ventures & Milestones"
    >
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {VENTURES.map((venture) => {
          const isHighlighted = initialVenture?.id === venture.id;
          return (
            <article
              key={venture.id}
              className={`flex flex-col overflow-hidden rounded-[4px] border bg-[#141311] transition ${
                isHighlighted ? 'border-[var(--secondary)]' : 'border-white/12'
              }`}
            >
              <div className="bg-[var(--primary)] p-2">
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#1a1814]">
                  <img
                    src={
                      venture.isCutout
                        ? '/images/theben-portrait.webp'
                        : venture.primaryImage
                    }
                    alt={venture.title}
                    loading="lazy"
                    className="size-full object-cover"
                  />
                </div>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--secondary)]">
                  {venture.year} · {venture.subtitle}
                </p>
                <h4 className="mt-1 text-xl font-extrabold text-[var(--primary)]">
                  {venture.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[var(--foreground)]/85">
                  {venture.description}
                </p>
                <ul className="mt-4 space-y-1.5 border-t border-white/10 pt-3 text-xs text-[var(--muted-foreground)]">
                  {venture.highlights.map((hl) => (
                    <li key={hl} className="flex items-start gap-2">
                      <Sparkles className="mt-0.5 size-3 shrink-0 text-[var(--secondary)]" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </div>
    </EditorialModal>
  );
}

export function GivingModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  return (
    <EditorialModal
      open={open}
      onClose={onClose}
      ariaLabel="Philanthropy and Advocacy"
      eyebrow="Community & National Advocacy"
      title="Building Something That Lasts"
      maxWidth="max-w-3xl"
      footer={
        <div className="flex flex-wrap items-center justify-between gap-4">
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--muted-foreground)]">
            Community updates via {ARTIST_META.handle}
          </span>
          <a
            href={ARTIST_META.socials.instagram}
            target="_blank"
            rel="noreferrer"
            className="btn-primary min-h-[2.7rem] px-6 text-xs"
          >
            <span className="btn-label flex items-center gap-2">
              <InstagramIcon className="size-4" />
              Follow @theben3
            </span>
          </a>
        </div>
      }
    >
      <p className="text-sm leading-relaxed text-[var(--foreground)]/90 sm:text-base">
        Throughout his career, Benjamin Mugisha (The Ben) has paired stadium-scale music with purposeful civic, health, and youth outreach across Rwanda and the diaspora.
      </p>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-[4px] border border-white/12 bg-[#141311] p-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--secondary)]">
            Public Health
          </p>
          <h4 className="mt-1 text-lg font-bold text-[var(--primary)]">
            Mission 2027 Ambassador
          </h4>
          <p className="mt-2 text-sm leading-relaxed text-[var(--foreground)]/80">
            Official goodwill ambassador for Rwanda&apos;s Ministry of Health and the Elekta Foundation—using national concert stages to champion early cervical and breast cancer screening across the Great Lakes region.
          </p>
        </div>

        <div className="rounded-[4px] border border-white/12 bg-[#141311] p-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--secondary)]">
            Youth Support
          </p>
          <h4 className="mt-1 text-lg font-bold text-[var(--primary)]">
            Light My Candle Initiative
          </h4>
          <p className="mt-2 text-sm leading-relaxed text-[var(--foreground)]/80">
            Partnering with youth-led nonprofit Light My Candle to provide educational materials, school supplies, and direct community support for underprivileged children in Kigali.
          </p>
        </div>
      </div>

      <div className="mt-4 rounded-[4px] border border-white/12 bg-[#141311] p-5">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--secondary)]">
          International Diplomacy · 2014
        </p>
        <h4 className="mt-1 text-lg font-bold text-[var(--primary)]">
          United Nations Headquarters, New York
        </h4>
        <p className="mt-2 text-sm leading-relaxed text-[var(--foreground)]/80">
          Invited to perform at the UN Headquarters in New York during the 20th commemoration of the 1994 Genocide against the Tutsi—representing Rwanda&apos;s message of resilience, peace, and unity on a global diplomatic stage.
        </p>
      </div>
    </EditorialModal>
  );
}

export function TourModal({
  open,
  onClose,
  onOpenBooking,
  currency,
  onCurrencyChange,
  onAddToCart,
}: {
  open: boolean;
  onClose: () => void;
  onOpenBooking: () => void;
  currency: CurrencyCode;
  onCurrencyChange: (c: CurrencyCode) => void;
  onAddToCart: (item: Omit<CartItem, 'quantity'>) => void;
}) {
  const [tab, setTab] = useState<'dates' | 'fanwall'>('dates');
  const [regionFilter, setRegionFilter] = useState<'All' | 'East Africa' | 'Diaspora'>('All');
  const [selectedTiers, setSelectedTiers] = useState<Record<string, string>>({});
  const [addedTicketKey, setAddedTicketKey] = useState<string | null>(null);
  const [alertEmail, setAlertEmail] = useState('');
  const [alertCity, setAlertCity] = useState('Kigali');
  const [subscribed, setSubscribed] = useState(false);

  const [fanNotes, setFanNotes] = useState<FanNote[]>(() => {
    try {
      const saved = localStorage.getItem('theben_fan_notes');
      if (saved) return [...JSON.parse(saved), ...INITIAL_FAN_NOTES];
    } catch {
      // ignore
    }
    return INITIAL_FAN_NOTES;
  });
  const [fanName, setFanName] = useState('');
  const [fanCity, setFanCity] = useState('');
  const [fanSong, setFanSong] = useState('Inshallah');
  const [fanMessage, setFanMessage] = useState('');
  const [notePosted, setNotePosted] = useState(false);

  const filtered =
    regionFilter === 'All'
      ? TOUR_EVENTS
      : TOUR_EVENTS.filter((ev) => ev.region === regionFilter);

  const handleAlertSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!alertEmail.trim()) return;
    try {
      localStorage.setItem(
        'theben_tour_alert',
        JSON.stringify({ email: alertEmail.trim(), city: alertCity, ts: Date.now() })
      );
    } catch {
      // ignore
    }
    setSubscribed(true);
  };

  const handlePostFanNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fanName.trim() || !fanMessage.trim()) return;
    const newNote: FanNote = {
      id: `fn-${Date.now()}`,
      author: fanName.trim(),
      city: fanCity.trim() || 'Global Diaspora',
      favoriteSong: fanSong,
      message: fanMessage.trim(),
      date: 'Just now',
    };
    setFanNotes((prev) => [newNote, ...prev]);
    try {
      const existingRaw = localStorage.getItem('theben_fan_notes');
      const existing = existingRaw ? JSON.parse(existingRaw) : [];
      localStorage.setItem('theben_fan_notes', JSON.stringify([newNote, ...existing]));
    } catch {
      // ignore
    }
    setFanName('');
    setFanCity('');
    setFanMessage('');
    setNotePosted(true);
    setTimeout(() => setNotePosted(false), 2500);
  };

  return (
    <EditorialModal
      open={open}
      onClose={onClose}
      ariaLabel="Live Shows, Tickets and Fan Circle"
      eyebrow="Live Appearances · VIP Passes · Fan Circle"
      title="Tour & Fan Circle"
      currency={currency}
      onCurrencyChange={onCurrencyChange}
    >
      {/* Top Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setTab('dates')}
            className={`cursor-pointer rounded-full px-4 py-1.5 font-mono text-xs uppercase tracking-[0.12em] transition ${
              tab === 'dates'
                ? 'bg-[var(--secondary)] font-bold text-[#12110f]'
                : 'border border-white/15 text-[var(--foreground)]/75 hover:border-white/40'
            }`}
          >
            Show Dates &amp; Tickets
          </button>
          <button
            type="button"
            onClick={() => setTab('fanwall')}
            className={`cursor-pointer rounded-full px-4 py-1.5 font-mono text-xs uppercase tracking-[0.12em] transition ${
              tab === 'fanwall'
                ? 'bg-[var(--secondary)] font-bold text-[#12110f]'
                : 'border border-white/15 text-[var(--foreground)]/75 hover:border-white/40'
            }`}
          >
            Fan Dedications ({fanNotes.length})
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            onClose();
            onOpenBooking();
          }}
          className="cursor-pointer font-mono text-xs uppercase tracking-[0.14em] text-[var(--secondary)] hover:underline"
        >
          Book for Festival / Arena →
        </button>
      </div>

      {tab === 'dates' ? (
        <>
          <div className="mt-4 flex items-center gap-2">
            {(['All', 'East Africa', 'Diaspora'] as const).map((region) => (
              <button
                key={region}
                type="button"
                onClick={() => setRegionFilter(region)}
                className={`cursor-pointer rounded-full px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.12em] transition ${
                  regionFilter === region
                    ? 'border border-[var(--secondary)] text-[var(--secondary)]'
                    : 'border border-white/10 text-[var(--muted-foreground)] hover:text-[var(--foreground)]'
                }`}
              >
                {region}
              </button>
            ))}
          </div>

          <div className="mt-4 space-y-4">
            {filtered.map((ev) => {
              const selectedTierId = selectedTiers[ev.id] ?? ev.ticketTiers[0].id;
              const activeTier =
                ev.ticketTiers.find((t) => t.id === selectedTierId) ?? ev.ticketTiers[0];
              const ticketKey = `tix-${ev.id}-${activeTier.id}`;
              const isAdded = addedTicketKey === ticketKey;

              return (
                <div
                  key={ev.id}
                  className="rounded-[4px] border border-white/12 bg-[#141311] p-4 sm:p-5"
                >
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                    <div className="flex items-start gap-4">
                      <div className="flex min-w-[5.25rem] flex-col items-center justify-center rounded-[4px] border border-[var(--secondary)]/35 bg-[var(--secondary)]/12 px-2.5 py-2.5 text-center">
                        <Calendar className="mb-1 size-3.5 text-[var(--secondary)]" />
                        <span className="font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--primary)]">
                          {ev.date}
                        </span>
                      </div>
                      <div>
                        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--secondary)]">
                          {ev.status} · {ev.region}
                        </span>
                        <h4 className="mt-0.5 text-lg font-extrabold text-[var(--primary)]">
                          {ev.title}
                        </h4>
                        <p className="mt-0.5 flex items-center gap-1.5 text-xs text-[var(--muted-foreground)]">
                          <MapPin className="size-3.5 text-[var(--secondary)]" />
                          {ev.venue} — {ev.city}
                        </p>
                        <p className="mt-2 text-xs leading-relaxed text-[var(--foreground)]/80">
                          {ev.note}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Selectable Ticket Tier Bar */}
                  <div className="mt-4 flex flex-col justify-between gap-3 border-t border-white/10 pt-3.5 sm:flex-row sm:items-center">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {ev.ticketTiers.map((tier) => (
                        <button
                          key={tier.id}
                          type="button"
                          onClick={() =>
                            setSelectedTiers((prev) => ({
                              ...prev,
                              [ev.id]: tier.id,
                            }))
                          }
                          className={`cursor-pointer rounded-sm px-2.5 py-1.5 text-left font-mono text-[10px] uppercase tracking-[0.08em] transition ${
                            activeTier.id === tier.id
                              ? 'bg-[var(--primary)] font-bold text-[#12110f]'
                              : 'border border-white/15 text-[var(--foreground)]/80 hover:border-white/40'
                          }`}
                        >
                          {tier.label} · {formatCurrency(tier.priceUsd, currency)}
                        </button>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        onAddToCart({
                          key: ticketKey,
                          id: `${ev.id}-${activeTier.id}`,
                          title: `${ev.title} — ${activeTier.label}`,
                          variant: `${ev.date} · ${ev.city}`,
                          kind: 'Ticket',
                          priceUsd: activeTier.priceUsd,
                          image: ev.image,
                        });
                        setAddedTicketKey(ticketKey);
                        setTimeout(() => setAddedTicketKey(null), 1600);
                      }}
                      className="btn-primary min-h-[2.45rem] shrink-0 px-5 text-[11px]"
                    >
                      <span className="btn-label flex items-center gap-1.5">
                        {isAdded ? <Check className="size-3.5" /> : <Ticket className="size-3.5" />}
                        {isAdded
                          ? 'Ticket Added'
                          : `Reserve · ${formatCurrency(activeTier.priceUsd, currency)}`}
                      </span>
                    </button>
                  </div>
                  <p className="mt-2 font-mono text-[10px] text-[var(--muted-foreground)]">
                    Includes: {activeTier.perks}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-6 rounded-[4px] border border-[var(--secondary)]/30 bg-[var(--secondary)]/8 p-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--secondary)]">
              Presale &amp; City Alerts
            </p>
            <h4 className="mt-1 text-lg font-bold text-[var(--primary)]">
              Get notified when The Ben announces a show near you
            </h4>
            {subscribed ? (
              <div className="mt-3 flex items-center gap-2 text-sm text-[var(--secondary)]">
                <Check className="size-4" />
                <span>
                  Confirmed — you&apos;re subscribed for <strong>{alertCity}</strong> tour announcements.
                </span>
              </div>
            ) : (
              <form
                onSubmit={handleAlertSubmit}
                className="mt-3 flex flex-col gap-2.5 sm:flex-row"
              >
                <input
                  type="email"
                  required
                  value={alertEmail}
                  onChange={(e) => setAlertEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="flex-1 rounded-full border border-white/15 bg-black/50 px-4 py-2.5 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:border-[var(--secondary)] focus:outline-none"
                />
                <select
                  value={alertCity}
                  onChange={(e) => setAlertCity(e.target.value)}
                  aria-label="Preferred tour city"
                  className="rounded-full border border-white/15 bg-black/50 px-4 py-2.5 text-sm text-[var(--foreground)] focus:border-[var(--secondary)] focus:outline-none"
                >
                  <option value="Kigali">Kigali / East Africa</option>
                  <option value="Kampala / Nairobi">Kampala / Nairobi</option>
                  <option value="North America">Dallas / North America</option>
                  <option value="Europe">Brussels / Paris / London</option>
                </select>
                <button type="submit" className="btn-primary min-h-[2.75rem] px-6 text-xs">
                  <span className="btn-label">Notify Me</span>
                </button>
              </form>
            )}
          </div>
        </>
      ) : (
        <div className="mt-5 space-y-5">
          <form
            onSubmit={handlePostFanNote}
            className="space-y-3 rounded-[4px] border border-white/12 bg-[#141311] p-4 sm:p-5"
          >
            <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--secondary)]">
              <MessageSquarePlus className="size-3.5" />
              Leave a Note for Kigali &amp; Global Fans
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <input
                type="text"
                required
                value={fanName}
                onChange={(e) => setFanName(e.target.value)}
                placeholder="Your Name *"
                className="rounded-[4px] border border-white/15 bg-black/50 px-3.5 py-2 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)]/60 focus:border-[var(--secondary)] focus:outline-none"
              />
              <input
                type="text"
                value={fanCity}
                onChange={(e) => setFanCity(e.target.value)}
                placeholder="City (e.g. Kigali, Dallas)"
                className="rounded-[4px] border border-white/15 bg-black/50 px-3.5 py-2 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)]/60 focus:border-[var(--secondary)] focus:outline-none"
              />
              <select
                value={fanSong}
                onChange={(e) => setFanSong(e.target.value)}
                aria-label="Favorite song"
                className="rounded-[4px] border border-white/15 bg-black/50 px-3.5 py-2 text-sm text-[var(--foreground)] focus:border-[var(--secondary)] focus:outline-none"
              >
                <option>Inshallah</option>
                <option>Plenty</option>
                <option>Habibi</option>
                <option>Why (ft. Diamond Platnumz)</option>
                <option>I&apos;m in Love</option>
                <option>Amahirwe Yambere</option>
              </select>
            </div>
            <div className="flex flex-col gap-2.5 sm:flex-row">
              <input
                type="text"
                required
                value={fanMessage}
                onChange={(e) => setFanMessage(e.target.value)}
                placeholder="Share a concert memory or dedication..."
                className="flex-1 rounded-[4px] border border-white/15 bg-black/50 px-3.5 py-2 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)]/60 focus:border-[var(--secondary)] focus:outline-none"
              />
              <button type="submit" className="btn-primary min-h-[2.5rem] px-5 text-xs">
                <span className="btn-label flex items-center gap-1.5">
                  <Heart className="size-3.5" />
                  Post Note
                </span>
              </button>
            </div>
            {notePosted && (
              <p className="font-mono text-xs text-[var(--secondary)]">
                ✓ Your shoutout has been added to the wall.
              </p>
            )}
          </form>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {fanNotes.map((note) => (
              <div
                key={note.id}
                className="rounded-[4px] border border-white/12 bg-[#141311] p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--secondary)]">
                    Fav: {note.favoriteSong}
                  </span>
                  <span className="font-mono text-[10px] text-[var(--muted-foreground)]">
                    {note.date}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[var(--foreground)]/85">
                  &ldquo;{note.message}&rdquo;
                </p>
                <p className="mt-2 font-mono text-xs text-[var(--muted-foreground)]">
                  — {note.author} · {note.city}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </EditorialModal>
  );
}

export function BookingEPKModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [tab, setTab] = useState<'booking' | 'epk' | 'timeline'>('booking');
  const [inquiryType, setInquiryType] = useState('Festival / Arena Headline');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [location, setLocation] = useState('');
  const [details, setDetails] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [copiedBio, setCopiedBio] = useState<'short' | 'full' | 'dossier' | null>(null);

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const code = `TB-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(code);
  };

  const copyDossier = () => {
    const summary = `BOOKING INQUIRY (${submittedRef})\nType: ${inquiryType}\nContact: ${name} (${email})\nDate: ${eventDate || 'TBD'}\nCity/Venue: ${location || 'TBD'}\nDetails: ${details}`;
    navigator.clipboard?.writeText(summary).catch(() => {});
    setCopiedBio('dossier');
    setTimeout(() => setCopiedBio(null), 2000);
  };

  const copyPressBio = (kind: 'short' | 'full') => {
    const text = kind === 'short' ? ARTIST_META.shortBio : ARTIST_META.fullBio;
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedBio(kind);
    setTimeout(() => setCopiedBio(null), 2000);
  };

  const handleDownloadEPK = () => {
    const content = [
      'THE BEN (BENJAMIN MUGISHA) — OFFICIAL ELECTRONIC PRESS KIT (EPK)',
      'Handle: @theben3 | Origin: Kigali, Rwanda',
      `Instagram: ${ARTIST_META.socials.instagram}`,
      `YouTube: ${ARTIST_META.socials.youtube}`,
      `Spotify: ${ARTIST_META.socials.spotify}`,
      '',
      '--- SHORT PRESS BIO ---',
      ARTIST_META.shortBio,
      '',
      '--- FULL BIOGRAPHY ---',
      ARTIST_META.fullBio,
      '',
      '--- CAREER MILESTONES & AWARDS ---',
      ...AWARDS.map((a) => `• ${a.year} — ${a.title} (${a.category}): ${a.detail}`),
      '',
      '--- RECENT LANDMARK RELEASES ---',
      ...FULL_CATALOG.slice(0, 6).map(
        (c) => `• ${c.year} — ${c.title}${c.featuredArtists ? ` ft. ${c.featuredArtists}` : ''}`
      ),
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'The-Ben-Official-EPK-2026.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <EditorialModal
      open={open}
      onClose={onClose}
      ariaLabel="Booking Management and Official Press Kit"
      eyebrow="Management · Press · Partnerships"
      title="Booking & Official EPK"
      maxWidth="max-w-4xl"
    >
      {/* Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setTab('booking')}
            className={`cursor-pointer rounded-full px-4 py-2 font-mono text-xs uppercase tracking-[0.12em] transition ${
              tab === 'booking'
                ? 'bg-[var(--secondary)] font-bold text-[#12110f]'
                : 'border border-white/15 text-[var(--foreground)]/80 hover:border-white/40'
            }`}
          >
            Booking Inquiry
          </button>
          <button
            type="button"
            onClick={() => setTab('epk')}
            className={`cursor-pointer rounded-full px-4 py-2 font-mono text-xs uppercase tracking-[0.12em] transition ${
              tab === 'epk'
                ? 'bg-[var(--secondary)] font-bold text-[#12110f]'
                : 'border border-white/15 text-[var(--foreground)]/80 hover:border-white/40'
            }`}
          >
            Press Kit &amp; Awards
          </button>
          <button
            type="button"
            onClick={() => setTab('timeline')}
            className={`cursor-pointer rounded-full px-4 py-2 font-mono text-xs uppercase tracking-[0.12em] transition ${
              tab === 'timeline'
                ? 'bg-[var(--secondary)] font-bold text-[#12110f]'
                : 'border border-white/15 text-[var(--foreground)]/80 hover:border-white/40'
            }`}
          >
            Life &amp; Career
          </button>
        </div>

        <button
          type="button"
          onClick={handleDownloadEPK}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--secondary)]/45 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--secondary)] transition hover:bg-[var(--secondary)] hover:text-[#12110f]"
        >
          <Download className="size-3.5" />
          Download EPK (.txt)
        </button>
      </div>

      {tab === 'booking' ? (
        submittedRef ? (
          <div className="mt-6 rounded-[4px] border border-[var(--secondary)]/40 bg-[#141311] p-6">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--secondary)]">
              Inquiry Brief Prepared · {submittedRef}
            </p>
            <h4 className="mt-2 text-2xl font-bold text-[var(--primary)]">
              Ready for Direct Management Dispatch
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-[var(--foreground)]/80">
              Copy your formatted booking brief below and send directly via The Ben&apos;s verified business handle <strong className="text-[var(--secondary)]">@theben3</strong> on Instagram or include in your production rider outreach.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={copyDossier}
                className="btn-primary min-h-[2.75rem] px-5 text-xs"
              >
                <span className="btn-label flex items-center gap-2">
                  {copiedBio === 'dossier' ? (
                    <Check className="size-4" />
                  ) : (
                    <Copy className="size-4" />
                  )}
                  {copiedBio === 'dossier' ? 'Copied Brief' : 'Copy Booking Brief'}
                </span>
              </button>
              <a
                href={ARTIST_META.socials.instagram}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[2.75rem] items-center gap-2 rounded-full border border-white/20 px-5 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--foreground)] transition hover:border-[var(--secondary)] hover:text-[var(--secondary)]"
              >
                <InstagramIcon className="size-4" />
                Message @theben3
                <ExternalLink className="size-3.5" />
              </a>
              <button
                type="button"
                onClick={() => setSubmittedRef(null)}
                className="cursor-pointer px-3 text-xs text-[var(--muted-foreground)] underline"
              >
                Edit details
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleBookingSubmit} className="mt-6 space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--muted-foreground)]">
                  Inquiry Category
                </label>
                <select
                  value={inquiryType}
                  onChange={(e) => setInquiryType(e.target.value)}
                  className="w-full rounded-[4px] border border-white/15 bg-[#141311] px-4 py-2.5 text-sm text-[var(--foreground)] focus:border-[var(--secondary)] focus:outline-none"
                >
                  <option>Festival / Arena Headline</option>
                  <option>Corporate / Gala Performance</option>
                  <option>Brand Partnership / Ambassadorship</option>
                  <option>Press / Media Feature</option>
                </select>
              </div>
              <div>
                <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--muted-foreground)]">
                  Target Date
                </label>
                <input
                  type="date"
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  className="w-full rounded-[4px] border border-white/15 bg-[#141311] px-4 py-2.5 text-sm text-[var(--foreground)] focus:border-[var(--secondary)] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--muted-foreground)]">
                  Your Name / Organization *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Promoter / Agency Name"
                  className="w-full rounded-[4px] border border-white/15 bg-[#141311] px-4 py-2.5 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)]/60 focus:border-[var(--secondary)] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--muted-foreground)]">
                  Work Email *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="booking@agency.com"
                  className="w-full rounded-[4px] border border-white/15 bg-[#141311] px-4 py-2.5 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)]/60 focus:border-[var(--secondary)] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--muted-foreground)]">
                City, Venue &amp; Estimated Capacity
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. Kigali · BK Arena (10,000)"
                className="w-full rounded-[4px] border border-white/15 bg-[#141311] px-4 py-2.5 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)]/60 focus:border-[var(--secondary)] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--muted-foreground)]">
                Event Overview &amp; Technical Notes *
              </label>
              <textarea
                required
                rows={3}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Share schedule, full live band vs. DJ track setup, hospitality, and travel requirements..."
                className="w-full rounded-[4px] border border-white/15 bg-[#141311] px-4 py-2.5 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)]/60 focus:border-[var(--secondary)] focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <span className="font-mono text-xs text-[var(--muted-foreground)]">
                Direct verified channel: {ARTIST_META.handle}
              </span>
              <button type="submit" className="btn-primary min-h-[3rem] px-7 text-xs">
                <span className="btn-label flex items-center gap-2">
                  <Send className="size-3.5" />
                  Prepare Booking Brief
                </span>
              </button>
            </div>
          </form>
        )
      ) : tab === 'epk' ? (
        <div className="mt-6 space-y-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-[4px] border border-white/12 bg-[#141311] p-5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--secondary)]">
                  Short Press Bio
                </span>
                <button
                  type="button"
                  onClick={() => copyPressBio('short')}
                  className="inline-flex cursor-pointer items-center gap-1 font-mono text-[11px] text-[var(--foreground)]/80 hover:text-[var(--secondary)]"
                >
                  {copiedBio === 'short' ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
                  {copiedBio === 'short' ? 'Copied' : 'Copy'}
                </button>
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-[var(--foreground)]/85 sm:text-sm">
                {ARTIST_META.shortBio}
              </p>
            </div>

            <div className="rounded-[4px] border border-white/12 bg-[#141311] p-5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--secondary)]">
                  Full Editorial Bio
                </span>
                <button
                  type="button"
                  onClick={() => copyPressBio('full')}
                  className="inline-flex cursor-pointer items-center gap-1 font-mono text-[11px] text-[var(--foreground)]/80 hover:text-[var(--secondary)]"
                >
                  {copiedBio === 'full' ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
                  {copiedBio === 'full' ? 'Copied' : 'Copy'}
                </button>
              </div>
              <p className="mt-2.5 max-h-52 overflow-y-auto pr-1 text-xs leading-relaxed text-[var(--foreground)]/85 sm:text-sm">
                {ARTIST_META.fullBio}
              </p>
            </div>
          </div>

          <div>
            <h4 className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[var(--secondary)]">
              <Award className="size-4" />
              Verified Accolades &amp; Milestones
            </h4>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {AWARDS.map((aw) => (
                <div
                  key={aw.title + aw.year}
                  className="rounded-[4px] border border-white/12 bg-[#141311] p-4"
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-[var(--secondary)]">
                    {aw.year} · {aw.category}
                  </p>
                  <h5 className="mt-0.5 text-sm font-bold text-[var(--primary)]">
                    {aw.title}
                  </h5>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--foreground)]/75">
                    {aw.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-6 space-y-4">
          <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[var(--secondary)]">
            <History className="size-4" />
            From Kampala &amp; Kigali Choirs to Sold-Out Arenas
          </p>
          <div className="space-y-3 border-l border-[var(--secondary)]/30 pl-5">
            {TIMELINE_MILESTONES.map((m) => (
              <div
                key={m.year}
                className="relative rounded-[4px] border border-white/12 bg-[#141311] p-4"
              >
                <span className="absolute -left-[25px] top-5 size-2.5 rounded-full bg-[var(--secondary)]" />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[var(--secondary)]">
                    {m.year}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--muted-foreground)]">
                    {m.location}
                  </span>
                </div>
                <h4 className="mt-1 text-base font-bold text-[var(--primary)]">
                  {m.title}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--foreground)]/80 sm:text-sm">
                  {m.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </EditorialModal>
  );
}

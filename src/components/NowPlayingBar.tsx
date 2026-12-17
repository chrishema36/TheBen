import { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  Disc3,
  Library,
  Pause,
  Play,
  ShoppingBag,
  SkipBack,
  SkipForward,
} from 'lucide-react';
import { PREVIEW_TRACKS, type PreviewTrack } from '../data/artistData';

export function NowPlayingBar({
  onOpenDiscography,
  onOpenCatalog,
  onOpenStore,
  onOpenCart,
  cartCount,
}: {
  onOpenDiscography: () => void;
  onOpenCatalog: () => void;
  onOpenStore: () => void;
  onOpenCart: () => void;
  cartCount: number;
}) {
  const [trackIdx, setTrackIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [collapsed, setCollapsed] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 640 : false
  );
  const [stepProgress, setStepProgress] = useState(0);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<number | null>(null);

  const track: PreviewTrack = PREVIEW_TRACKS[trackIdx];

  const stopSynth = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (audioCtxRef.current && audioCtxRef.current.state === 'running') {
      audioCtxRef.current.suspend().catch(() => {});
    }
  };

  useEffect(() => {
    if (!playing) {
      stopSynth();
      return;
    }

    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;

    if (!AudioContextClass) return;

    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioContextClass();
    }
    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    let chordIndex = 0;

    const triggerWarmChord = () => {
      if (!ctx || ctx.state !== 'running') return;
      const now = ctx.currentTime;
      const chord = track.chords[chordIndex % track.chords.length];
      chordIndex = (chordIndex + 1) % track.chords.length;
      setStepProgress((chordIndex / track.chords.length) * 100 || 100);

      const master = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1150, now);

      master.gain.setValueAtTime(0.0001, now);
      master.gain.exponentialRampToValueAtTime(0.09, now + 0.08);
      master.gain.exponentialRampToValueAtTime(0.001, now + 1.85);

      filter.connect(master);
      master.connect(ctx.destination);

      chord.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        osc.type = i % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, now + i * 0.03);
        osc.connect(filter);
        osc.start(now + i * 0.03);
        osc.stop(now + 1.9);
      });
    };

    triggerWarmChord();
    const intervalMs = Math.round((60 / track.tempoBpm) * 3200);
    timerRef.current = window.setInterval(triggerWarmChord, intervalMs);

    return () => {
      stopSynth();
    };
  }, [playing, track]);

  useEffect(() => {
    return () => {
      stopSynth();
      audioCtxRef.current?.close().catch(() => {});
    };
  }, []);

  if (collapsed) {
    return (
      <div className="fixed bottom-4 right-4 z-30 flex items-center gap-2">
        <button
          type="button"
          onClick={onOpenStore}
          className="flex cursor-pointer items-center gap-1.5 rounded-full bg-[var(--secondary)] px-3.5 py-2 text-xs font-bold uppercase tracking-[0.08em] text-[#12110f] shadow-xl transition hover:bg-[var(--primary)]"
        >
          <ShoppingBag className="size-3.5" />
          <span>Shop{cartCount > 0 ? ` (${cartCount})` : ''}</span>
        </button>
        <button
          type="button"
          onClick={() => setCollapsed(false)}
          aria-label="Expand music preview player"
          className="flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-[#12110f]/90 px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.1em] text-[var(--foreground)] shadow-2xl backdrop-blur-md transition hover:border-[var(--secondary)]"
        >
          <Disc3 className={`size-4 text-[var(--secondary)] ${playing ? 'animate-spin' : ''}`} />
          <span>{track.title}</span>
        </button>
      </div>
    );
  }

  return (
    <aside
      aria-label="Audio Preview and Quick Store Bar"
      className="fixed bottom-3.5 right-4 z-30 flex max-w-[calc(100vw-2rem)] items-center gap-2.5 rounded-2xl border border-white/15 bg-[#12110f]/92 px-3 py-2 text-[var(--foreground)] shadow-[0_18px_40px_rgba(0,0,0,0.55)] backdrop-blur-xl sm:bottom-4 sm:right-[var(--gutter)] sm:gap-3 sm:px-3.5 sm:py-2.5"
    >
      <button
        type="button"
        onClick={() => setPlaying((p) => !p)}
        aria-label={playing ? `Pause ${track.title} preview` : `Play ${track.title} studio preview`}
        className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[var(--secondary)] text-[#12110f] transition hover:scale-105 sm:size-9"
      >
        {playing ? (
          <Pause className="size-3.5 fill-current sm:size-4" />
        ) : (
          <Play className="ml-0.5 size-3.5 fill-current sm:size-4" />
        )}
      </button>

      <div className="min-w-0 flex-1 pr-1 sm:w-40">
        <div className="flex items-center justify-between gap-2">
          <p className="truncate text-xs font-bold text-[var(--primary)]">
            {track.title}
          </p>
          <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--secondary)]">
            {track.year}
          </span>
        </div>
        <p className="truncate font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--muted-foreground)]">
          {playing ? 'Studio Chord Loop' : track.era}
        </p>
        <div className="mt-1.5 h-[2px] w-full overflow-hidden rounded-full bg-white/15">
          <div
            className="h-full bg-[var(--secondary)] transition-all duration-700"
            style={{ width: playing ? `${stepProgress}%` : '24%' }}
          />
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1">
        <button
          type="button"
          onClick={() =>
            setTrackIdx((i) => (i - 1 + PREVIEW_TRACKS.length) % PREVIEW_TRACKS.length)
          }
          aria-label="Previous track"
          className="flex size-7 cursor-pointer items-center justify-center rounded-full text-[var(--foreground)]/70 transition hover:bg-white/10 hover:text-[var(--foreground)]"
        >
          <SkipBack className="size-3.5" />
        </button>
        <button
          type="button"
          onClick={() => setTrackIdx((i) => (i + 1) % PREVIEW_TRACKS.length)}
          aria-label="Next track"
          className="flex size-7 cursor-pointer items-center justify-center rounded-full text-[var(--foreground)]/70 transition hover:bg-white/10 hover:text-[var(--foreground)]"
        >
          <SkipForward className="size-3.5" />
        </button>

        <button
          type="button"
          onClick={onOpenCatalog}
          title="Search full catalog & credits"
          className="hidden cursor-pointer items-center gap-1 rounded-full border border-white/15 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--foreground)]/85 transition hover:border-[var(--secondary)] hover:text-[var(--secondary)] md:inline-flex"
        >
          <Library className="size-3" />
          Catalog
        </button>

        <button
          type="button"
          onClick={onOpenDiscography}
          className="hidden cursor-pointer rounded-full border border-white/15 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--foreground)]/85 transition hover:border-[var(--secondary)] hover:text-[var(--secondary)] lg:inline-flex"
        >
          Eras
        </button>

        <button
          type="button"
          onClick={cartCount > 0 ? onOpenCart : onOpenStore}
          className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[var(--secondary)] px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-[#12110f] transition hover:bg-[var(--primary)]"
        >
          <ShoppingBag className="size-3" />
          <span>{cartCount > 0 ? `Bag (${cartCount})` : 'Shop'}</span>
        </button>

        <button
          type="button"
          onClick={() => setCollapsed(true)}
          aria-label="Minimize music preview bar"
          className="flex size-7 cursor-pointer items-center justify-center rounded-full text-[var(--muted-foreground)] transition hover:bg-white/10 hover:text-[var(--foreground)]"
        >
          <ChevronDown className="size-3.5" />
        </button>
      </div>
    </aside>
  );
}

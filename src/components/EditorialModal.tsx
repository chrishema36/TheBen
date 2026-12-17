import { useEffect, type ReactNode } from 'react';
import { X } from 'lucide-react';
import type { CurrencyCode } from '../data/artistData';

export function EditorialModal({
  open,
  onClose,
  eyebrow,
  title,
  ariaLabel,
  maxWidth = 'max-w-5xl',
  currency,
  onCurrencyChange,
  headerActions,
  footer,
  children,
}: {
  open: boolean;
  onClose: () => void;
  eyebrow: string;
  title: string;
  ariaLabel: string;
  maxWidth?: string;
  currency?: CurrencyCode;
  onCurrencyChange?: (code: CurrencyCode) => void;
  headerActions?: ReactNode;
  footer?: ReactNode;
  children: ReactNode;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={ariaLabel}
      data-lenis-prevent
      onClick={onClose}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/82 p-3 backdrop-blur-md sm:p-5"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        data-lenis-prevent
        className={`relative flex max-h-[90svh] w-full ${maxWidth} flex-col overflow-hidden rounded-[6px] border border-[var(--secondary)]/30 bg-[#0d0c0b] text-[var(--foreground)] shadow-[0_32px_90px_rgba(0,0,0,0.85)]`}
      >
        {/* Cream Pebble Editorial Header matching main Hero & Giving sections */}
        <header className="relative shrink-0 overflow-hidden border-b border-[var(--tint-2)]/15 bg-[var(--tint-3)] px-5 py-4 text-[var(--tint-2)] sm:px-8 sm:py-5">
          <div className="tex-pebble-cream pointer-events-none absolute inset-0 opacity-85" />
          <div className="relative z-10 flex items-start justify-between gap-4">
            <div className="min-w-0">
              <p className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-[var(--tint-2)]/70 sm:text-[11px]">
                {eyebrow}
              </p>
              <h3 className="font-heading mt-1 text-3xl uppercase leading-[0.88] tracking-[-0.02em] text-[var(--tint-2)] sm:text-5xl">
                {title}
              </h3>
            </div>

            <div className="flex shrink-0 items-center gap-2 sm:gap-3">
              {currency && onCurrencyChange && (
                <div
                  role="group"
                  aria-label="Currency selector"
                  className="flex items-center overflow-hidden rounded-full border border-[var(--tint-2)]/25 bg-[var(--tint-2)]/10 p-0.5"
                >
                  {(['USD', 'RWF', 'EUR'] as const).map((code) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => onCurrencyChange(code)}
                      className={`cursor-pointer rounded-full px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.08em] transition ${
                        currency === code
                          ? 'bg-[var(--tint-2)] text-[var(--primary)]'
                          : 'text-[var(--tint-2)]/75 hover:text-[var(--tint-2)]'
                      }`}
                    >
                      {code}
                    </button>
                  ))}
                </div>
              )}

              {headerActions}

              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="flex size-9 cursor-pointer items-center justify-center rounded-full border border-[var(--tint-2)]/25 bg-[var(--tint-2)] text-[var(--primary)] transition hover:bg-[var(--secondary)] hover:text-[var(--tint-2)] sm:size-10"
              >
                <X className="size-4 sm:size-5" />
              </button>
            </div>
          </div>
        </header>

        {/* Scrollable Obsidian Leather Content Area */}
        <div
          data-lenis-prevent
          className="relative min-h-0 flex-1 overflow-y-auto overscroll-contain bg-[#0d0c0b] px-5 py-6 sm:px-8 sm:py-7"
          style={{ WebkitOverflowScrolling: 'touch' }}
        >
          <div className="tex-leather-dark pointer-events-none fixed inset-0 opacity-40" />
          <div className="relative z-10">{children}</div>
        </div>

        {/* Optional Sticky Footer Action Bar */}
        {footer && (
          <footer className="relative z-20 shrink-0 border-t border-white/12 bg-[#12110f] px-5 py-3.5 sm:px-8 sm:py-4">
            {footer}
          </footer>
        )}
      </div>
    </div>
  );
}

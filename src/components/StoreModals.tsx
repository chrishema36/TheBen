import { useState } from 'react';
import {
  Check,
  Crown,
  Disc3,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Trash2,
} from 'lucide-react';
import {
  ARTIST_META,
  MEMBERSHIP_PLANS,
  SHOUTOUT_PACKAGES,
  STORE_PRODUCTS,
  formatCurrency,
  type CartItem,
  type CurrencyCode,
} from '../data/artistData';
import { EditorialModal } from './EditorialModal';

export function StoreModal({
  open,
  onClose,
  currency,
  onCurrencyChange,
  cartCount,
  onOpenCart,
  onAddToCart,
}: {
  open: boolean;
  onClose: () => void;
  currency: CurrencyCode;
  onCurrencyChange: (c: CurrencyCode) => void;
  cartCount: number;
  onOpenCart: () => void;
  onAddToCart: (item: Omit<CartItem, 'quantity'>) => void;
}) {
  const [tab, setTab] = useState<'shop' | 'digital' | 'club' | 'dedications'>('shop');
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>({});
  const [addedKey, setAddedKey] = useState<string | null>(null);

  // Dedication personalization form
  const [recipientName, setRecipientName] = useState('');
  const [occasion, setOccasion] = useState('Wedding / Anniversary');
  const [preferredSong, setPreferredSong] = useState('Habibi');
  const [dedicationNote, setDedicationNote] = useState('');

  const handleAdd = (item: Omit<CartItem, 'quantity'>) => {
    onAddToCart(item);
    setAddedKey(item.key);
    setTimeout(() => setAddedKey(null), 1600);
  };

  const physicalItems = STORE_PRODUCTS.filter((p) => p.category !== 'Digital Master');
  const digitalItems = STORE_PRODUCTS.filter((p) => p.category === 'Digital Master');

  return (
    <EditorialModal
      open={open}
      onClose={onClose}
      ariaLabel="The Ben Official Store, Digital Releases and Inner Circle"
      eyebrow={`${ARTIST_META.stageName} · Official Storefront & Patronage`}
      title="Shop · Music · VIP"
      currency={currency}
      onCurrencyChange={onCurrencyChange}
      headerActions={
        <button
          type="button"
          onClick={() => {
            onClose();
            onOpenCart();
          }}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[var(--tint-2)] px-3.5 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-[var(--secondary)] transition hover:bg-[var(--secondary)] hover:text-[var(--tint-2)]"
        >
          <ShoppingBag className="size-3.5" />
          Bag ({cartCount})
        </button>
      }
      footer={
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--muted-foreground)]">
            Supports Mobile Money (MTN/Airtel RW), Visa, Mastercard &amp; PayPal
          </p>
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenCart();
            }}
            className="btn-primary min-h-[2.65rem] px-6 text-xs"
          >
            <span className="btn-label flex items-center gap-2">
              <ShoppingBag className="size-3.5" />
              Review Bag ({cartCount})
            </span>
          </button>
        </div>
      }
    >
      {/* Category Navigation Pills */}
      <div className="mb-6 flex flex-wrap gap-2 border-b border-white/10 pb-4">
        {[
          { id: 'shop', label: 'Vinyl & Merch' },
          { id: 'digital', label: 'Lossless Downloads' },
          { id: 'club', label: 'Inner Circle Club' },
          { id: 'dedications', label: 'Song Dedications' },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id as typeof tab)}
            className={`cursor-pointer rounded-full px-4 py-2 font-mono text-xs uppercase tracking-[0.12em] transition ${
              tab === t.id
                ? 'bg-[var(--secondary)] font-bold text-[#12110f]'
                : 'border border-white/15 bg-white/[0.03] text-[var(--foreground)]/80 hover:border-white/40'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Physical Merch & Limited Vinyl */}
      {tab === 'shop' && (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {physicalItems.map((product) => {
            const activeVariant =
              selectedVariants[product.id] ?? product.variants[0];
            const itemKey = `${product.id}-${activeVariant}`;
            const isAdded = addedKey === itemKey;
            const adjustedUsd =
              activeVariant.includes('Signed') ? product.priceUsd + 20 : product.priceUsd;

            return (
              <article
                key={product.id}
                className="flex flex-col overflow-hidden rounded-[4px] border border-white/12 bg-[#141311]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
                  <img
                    src={product.image}
                    alt={product.title}
                    loading="lazy"
                    className="size-full object-cover"
                  />
                  <span className="absolute left-3 top-3 rounded-sm bg-[#0b0b0a]/85 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--secondary)] backdrop-blur-sm">
                    {product.tag}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h4 className="text-lg font-extrabold leading-tight text-[var(--primary)]">
                      {product.title}
                    </h4>
                    <span className="shrink-0 font-mono text-base font-bold text-[var(--secondary)]">
                      {formatCurrency(adjustedUsd, currency)}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--foreground)]/80 sm:text-sm">
                    {product.description}
                  </p>

                  <ul className="mt-3 space-y-1 text-xs text-[var(--muted-foreground)]">
                    {product.details.map((d) => (
                      <li key={d} className="flex items-center gap-2">
                        <Sparkles className="size-3 shrink-0 text-[var(--secondary)]" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 pt-3 border-t border-white/10">
                    <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--muted-foreground)]">
                      Select Option:
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {product.variants.map((variant) => (
                        <button
                          key={variant}
                          type="button"
                          onClick={() =>
                            setSelectedVariants((prev) => ({
                              ...prev,
                              [product.id]: variant,
                            }))
                          }
                          className={`cursor-pointer rounded-sm px-2.5 py-1 font-mono text-[11px] transition ${
                            activeVariant === variant
                              ? 'bg-[var(--primary)] font-bold text-[#12110f]'
                              : 'border border-white/15 text-[var(--foreground)]/80 hover:border-white/40'
                          }`}
                        >
                          {variant}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      handleAdd({
                        key: itemKey,
                        id: product.id,
                        title: product.title,
                        variant: activeVariant,
                        kind: 'Merch',
                        priceUsd: adjustedUsd,
                        image: product.image,
                      })
                    }
                    className="btn-primary mt-5 min-h-[2.75rem] w-full text-xs"
                  >
                    <span className="btn-label flex items-center gap-2">
                      {isAdded ? <Check className="size-4" /> : <ShoppingBag className="size-3.5" />}
                      {isAdded
                        ? 'Added to Bag'
                        : `Add to Bag · ${formatCurrency(adjustedUsd, currency)}`}
                    </span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Direct-to-Fan Lossless Digital Masters */}
      {tab === 'digital' && (
        <div className="space-y-4">
          <div className="rounded-[4px] border border-[var(--secondary)]/30 bg-[var(--secondary)]/10 p-4">
            <p className="font-mono text-xs uppercase tracking-[0.15em] text-[var(--secondary)]">
              <Disc3 className="mr-1.5 inline size-4" />
              Direct Artist Support · 24-Bit Studio Quality
            </p>
            <p className="mt-1 text-sm text-[var(--foreground)]/85">
              Own studio-grade WAV/FLAC masters, instrumental acoustic stems, and official lyric booklets directly from The Ben.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {digitalItems.map((product) => {
              const activeVariant =
                selectedVariants[product.id] ?? product.variants[0];
              const itemKey = `${product.id}-${activeVariant}`;
              const isAdded = addedKey === itemKey;

              return (
                <article
                  key={product.id}
                  className="flex flex-col justify-between rounded-[4px] border border-white/12 bg-[#141311] p-5"
                >
                  <div>
                    <div className="flex items-start gap-4">
                      <img
                        src={product.image}
                        alt={product.title}
                        className="size-20 shrink-0 rounded-[2px] border border-white/15 object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--secondary)]">
                          {product.tag}
                        </span>
                        <h4 className="mt-1 text-lg font-bold text-[var(--primary)]">
                          {product.title}
                        </h4>
                        <p className="mt-1 font-mono text-sm font-bold text-[var(--secondary)]">
                          {formatCurrency(product.priceUsd, currency)}
                        </p>
                      </div>
                    </div>

                    <p className="mt-4 text-xs leading-relaxed text-[var(--foreground)]/80 sm:text-sm">
                      {product.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {product.variants.map((variant) => (
                        <button
                          key={variant}
                          type="button"
                          onClick={() =>
                            setSelectedVariants((prev) => ({
                              ...prev,
                              [product.id]: variant,
                            }))
                          }
                          className={`cursor-pointer rounded-sm px-2.5 py-1 font-mono text-[11px] transition ${
                            activeVariant === variant
                              ? 'bg-[var(--primary)] font-bold text-[#12110f]'
                              : 'border border-white/15 text-[var(--foreground)]/80 hover:border-white/40'
                          }`}
                        >
                          {variant}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      handleAdd({
                        key: itemKey,
                        id: product.id,
                        title: product.title,
                        variant: activeVariant,
                        kind: 'Digital',
                        priceUsd: product.priceUsd,
                        image: product.image,
                      })
                    }
                    className="btn-primary mt-5 min-h-[2.75rem] w-full text-xs"
                  >
                    <span className="btn-label flex items-center gap-2">
                      {isAdded ? <Check className="size-4" /> : <ShoppingBag className="size-3.5" />}
                      {isAdded ? 'Added to Bag' : 'Purchase Digital Pack'}
                    </span>
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* Paid Fan Club Membership: The Ben Inner Circle */}
      {tab === 'club' && (
        <div className="space-y-5">
          <div className="rounded-[4px] border border-[var(--secondary)]/30 bg-[#151310] p-5">
            <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[var(--secondary)]">
              <Crown className="size-4" />
              Official Fan Patronage · Early Presales &amp; Unreleased Vault
            </p>
            <h4 className="font-heading mt-1.5 text-3xl uppercase text-[var(--primary)]">
              The Ben Inner Circle
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-[var(--foreground)]/80">
              Join supporters across Kigali, East Africa, North America, and Europe for unreleased acoustic sessions, first-access BK Arena presale tickets, and member-only vinyl &amp; tour drops.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {MEMBERSHIP_PLANS.map((plan) => {
              const key = `mem-${plan.id}`;
              const isAdded = addedKey === key;
              return (
                <div
                  key={plan.id}
                  className="flex flex-col justify-between rounded-[4px] border border-[var(--secondary)]/35 bg-[#141311] p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-sm bg-[var(--secondary)]/15 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--secondary)]">
                        {plan.badge}
                      </span>
                      <span className="font-mono text-xs text-[var(--muted-foreground)]">
                        {plan.billing}
                      </span>
                    </div>

                    <h4 className="mt-3 text-xl font-extrabold text-[var(--primary)]">
                      {plan.title}
                    </h4>
                    <p className="font-heading mt-1 text-4xl text-[var(--secondary)]">
                      {formatCurrency(plan.priceUsd, currency)}
                    </p>

                    <ul className="mt-4 space-y-2 border-t border-white/10 pt-4 text-sm text-[var(--foreground)]/85">
                      {plan.perks.map((perk) => (
                        <li key={perk} className="flex items-start gap-2.5">
                          <Check className="mt-0.5 size-4 shrink-0 text-[var(--secondary)]" />
                          <span>{perk}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      handleAdd({
                        key,
                        id: plan.id,
                        title: plan.title,
                        variant: plan.billing,
                        kind: 'Membership',
                        priceUsd: plan.priceUsd,
                        image: '/images/theben-portrait.webp',
                      })
                    }
                    className="btn-primary mt-6 min-h-[2.85rem] w-full text-xs"
                  >
                    <span className="btn-label flex items-center gap-2">
                      {isAdded ? <Check className="size-4" /> : <Crown className="size-4" />}
                      {isAdded ? 'Added to Bag' : 'Join Inner Circle'}
                    </span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Custom Wedding / Celebration Song Dedications */}
      {tab === 'dedications' && (
        <div className="space-y-5">
          <div className="rounded-[4px] border border-white/12 bg-[#151310] p-5">
            <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[var(--secondary)]">
              <Heart className="size-4" />
              Weddings · Anniversaries · Diaspora Celebrations
            </p>
            <h4 className="font-heading mt-1.5 text-3xl uppercase text-[var(--primary)]">
              Personal Video &amp; Song Dedications
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-[var(--foreground)]/80">
              Surprise a partner, newlyweds, or family member with a personalized video blessing or acoustic chorus from The Ben singing classics like <em>Habibi</em>, <em>Ni Forever</em>, or <em>Plenty</em>.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 rounded-[4px] border border-white/12 bg-[#141311] p-5 sm:grid-cols-3">
            <div>
              <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--muted-foreground)]">
                Recipient Name(s)
              </label>
              <input
                type="text"
                value={recipientName}
                onChange={(e) => setRecipientName(e.target.value)}
                placeholder="e.g. Keza & Eric"
                className="w-full rounded-[4px] border border-white/15 bg-black/50 px-3.5 py-2 text-sm text-[var(--foreground)] focus:border-[var(--secondary)] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--muted-foreground)]">
                Occasion
              </label>
              <select
                value={occasion}
                onChange={(e) => setOccasion(e.target.value)}
                className="w-full rounded-[4px] border border-white/15 bg-black/50 px-3.5 py-2 text-sm text-[var(--foreground)] focus:border-[var(--secondary)] focus:outline-none"
              >
                <option>Wedding / Anniversary</option>
                <option>Birthday Milestone</option>
                <option>Proposal Surprise</option>
                <option>Graduation / Diaspora Gift</option>
              </select>
            </div>
            <div>
              <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--muted-foreground)]">
                Song Choice
              </label>
              <select
                value={preferredSong}
                onChange={(e) => setPreferredSong(e.target.value)}
                className="w-full rounded-[4px] border border-white/15 bg-black/50 px-3.5 py-2 text-sm text-[var(--foreground)] focus:border-[var(--secondary)] focus:outline-none"
              >
                <option>Habibi</option>
                <option>Ni Forever</option>
                <option>Plenty</option>
                <option>Inshallah</option>
                <option>Ndaje</option>
              </select>
            </div>
            <div className="sm:col-span-3">
              <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--muted-foreground)]">
                Special Message / Pronunciation Note
              </label>
              <input
                type="text"
                value={dedicationNote}
                onChange={(e) => setDedicationNote(e.target.value)}
                placeholder="Share what The Ben should say in English or Kinyarwanda..."
                className="w-full rounded-[4px] border border-white/15 bg-black/50 px-3.5 py-2 text-sm text-[var(--foreground)] focus:border-[var(--secondary)] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {SHOUTOUT_PACKAGES.map((pkg) => {
              const variantLabel = `${recipientName.trim() || 'Custom Recipient'} · ${occasion} (${preferredSong})`;
              const key = `${pkg.id}-${variantLabel}`;
              const isAdded = addedKey === key;

              return (
                <div
                  key={pkg.id}
                  className="flex flex-col justify-between rounded-[4px] border border-white/12 bg-[#141311] p-5"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--secondary)]">
                        {pkg.turnaround}
                      </span>
                      <span className="font-mono text-lg font-bold text-[var(--primary)]">
                        {formatCurrency(pkg.priceUsd, currency)}
                      </span>
                    </div>
                    <h4 className="mt-2 text-lg font-bold text-[var(--primary)]">
                      {pkg.title}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--foreground)]/80 sm:text-sm">
                      {pkg.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      handleAdd({
                        key,
                        id: pkg.id,
                        title: pkg.title,
                        variant: dedicationNote
                          ? `${variantLabel} — "${dedicationNote}"`
                          : variantLabel,
                        kind: 'Dedication',
                        priceUsd: pkg.priceUsd,
                        image: '/images/guitar-studio-warm.webp',
                      })
                    }
                    className="btn-primary mt-5 min-h-[2.75rem] w-full text-xs"
                  >
                    <span className="btn-label flex items-center gap-2">
                      {isAdded ? <Check className="size-4" /> : <Heart className="size-3.5" />}
                      {isAdded ? 'Dedication Added' : 'Book Dedication'}
                    </span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </EditorialModal>
  );
}

export function CartModal({
  open,
  onClose,
  currency,
  onCurrencyChange,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onOpenStore,
}: {
  open: boolean;
  onClose: () => void;
  currency: CurrencyCode;
  onCurrencyChange: (c: CurrencyCode) => void;
  items: CartItem[];
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
  onOpenStore: () => void;
}) {
  const [paymentMethod, setPaymentMethod] = useState<'momo' | 'card' | 'paypal'>('momo');
  const [buyerName, setBuyerName] = useState('');
  const [buyerContact, setBuyerContact] = useState('');
  const [buyerAddress, setBuyerAddress] = useState('');
  const [orderRef, setOrderRef] = useState<string | null>(null);

  const subtotalUsd = items.reduce((sum, item) => sum + item.priceUsd * item.quantity, 0);
  const needsShipping = items.some((item) => item.kind === 'Merch');
  const shippingUsd = needsShipping ? 12 : 0;
  const totalUsd = subtotalUsd + shippingUsd;

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    const ref = `TB-PAY-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderRef(ref);
    onClearCart();
  };

  return (
    <EditorialModal
      open={open}
      onClose={() => {
        setOrderRef(null);
        onClose();
      }}
      ariaLabel="Your Shopping Bag and Checkout"
      eyebrow="Direct Fan Checkout"
      title={orderRef ? 'Order Confirmed' : `Your Bag (${items.reduce((a, b) => a + b.quantity, 0)})`}
      maxWidth="max-w-4xl"
      currency={currency}
      onCurrencyChange={onCurrencyChange}
    >
      {orderRef ? (
        <div className="space-y-5 rounded-[4px] border border-[var(--secondary)]/40 bg-[#141311] p-6">
          <div className="flex items-center gap-3 text-[var(--secondary)]">
            <ShieldCheck className="size-7" />
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em]">
                Reservation Recorded · {orderRef}
              </p>
              <h4 className="text-2xl font-extrabold text-[var(--primary)]">
                Murakoze, {buyerName || 'Fan'}!
              </h4>
            </div>
          </div>

          <p className="text-sm leading-relaxed text-[var(--foreground)]/85">
            Your order summary for <strong className="text-[var(--secondary)]">{paymentMethod === 'momo' ? 'MTN / Airtel Mobile Money' : paymentMethod === 'card' ? 'Visa / Mastercard' : 'PayPal'}</strong> has been prepared for <strong>{buyerContact}</strong>. Connect your live Flutterwave / MTN MoMo / Stripe merchant keys to trigger instant automated charge and download delivery in production.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                setOrderRef(null);
                onClose();
              }}
              className="btn-primary min-h-[2.75rem] px-6 text-xs"
            >
              <span className="btn-label">Done</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setOrderRef(null);
                onClose();
                onOpenStore();
              }}
              className="cursor-pointer rounded-full border border-white/20 px-5 py-2.5 font-mono text-xs uppercase tracking-[0.12em] text-[var(--foreground)] hover:border-[var(--secondary)]"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      ) : items.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <ShoppingBag className="size-10 text-[var(--secondary)]/60" />
          <h4 className="font-heading mt-4 text-3xl uppercase text-[var(--primary)]">
            Your Bag Is Empty
          </h4>
          <p className="mt-2 max-w-md text-sm text-[var(--muted-foreground)]">
            Explore limited Plenty Love vinyl, BK Arena tour tees, lossless studio downloads, VIP concert passes, or Inner Circle fan club passes.
          </p>
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenStore();
            }}
            className="btn-primary mt-6 min-h-[2.85rem] px-7 text-xs"
          >
            <span className="btn-label">Browse Official Store</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-[1.25fr_1fr]">
          {/* Cart Items */}
          <div className="space-y-3">
            {items.map((item) => (
              <div
                key={item.key}
                className="flex items-start gap-3.5 rounded-[4px] border border-white/12 bg-[#141311] p-4"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="size-16 shrink-0 rounded-[2px] border border-white/10 object-cover"
                />
                <div className="min-w-0 flex-1">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--secondary)]">
                    {item.kind}
                  </span>
                  <h4 className="text-sm font-bold text-[var(--primary)]">
                    {item.title}
                  </h4>
                  <p className="mt-0.5 text-xs text-[var(--muted-foreground)]">
                    {item.variant}
                  </p>
                  <div className="mt-3 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 rounded-full border border-white/15 bg-black/40 px-2 py-0.5">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.key, -1)}
                        aria-label={`Decrease quantity of ${item.title}`}
                        className="cursor-pointer p-1 text-[var(--foreground)]/70 hover:text-[var(--secondary)]"
                      >
                        <Minus className="size-3" />
                      </button>
                      <span className="min-w-[1.25rem] text-center font-mono text-xs">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.key, 1)}
                        aria-label={`Increase quantity of ${item.title}`}
                        className="cursor-pointer p-1 text-[var(--foreground)]/70 hover:text-[var(--secondary)]"
                      >
                        <Plus className="size-3" />
                      </button>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="font-mono text-sm font-bold text-[var(--primary)]">
                        {formatCurrency(item.priceUsd * item.quantity, currency)}
                      </span>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.key)}
                        aria-label={`Remove ${item.title}`}
                        className="cursor-pointer text-[var(--muted-foreground)] hover:text-red-400"
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Checkout Panel */}
          <form
            onSubmit={handleCheckout}
            className="flex flex-col justify-between rounded-[4px] border border-[var(--secondary)]/30 bg-[#141311] p-5"
          >
            <div className="space-y-4">
              <h4 className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[var(--secondary)]">
                Payment Method &amp; Delivery
              </h4>

              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'momo', label: 'MoMo RW' },
                  { id: 'card', label: 'Card' },
                  { id: 'paypal', label: 'PayPal' },
                ].map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setPaymentMethod(m.id as typeof paymentMethod)}
                    className={`cursor-pointer rounded-[4px] py-2 font-mono text-[11px] font-bold uppercase tracking-[0.08em] transition ${
                      paymentMethod === m.id
                        ? 'bg-[var(--secondary)] text-[#12110f]'
                        : 'border border-white/15 text-[var(--foreground)]/80 hover:border-white/40'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>

              <div>
                <label className="mb-1 block font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--muted-foreground)]">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={buyerName}
                  onChange={(e) => setBuyerName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full rounded-[4px] border border-white/15 bg-black/50 px-3.5 py-2 text-sm text-[var(--foreground)] focus:border-[var(--secondary)] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--muted-foreground)]">
                  {paymentMethod === 'momo'
                    ? 'Email & MoMo Phone (+250...) *'
                    : 'Email for Receipt & Downloads *'}
                </label>
                <input
                  type="text"
                  required
                  value={buyerContact}
                  onChange={(e) => setBuyerContact(e.target.value)}
                  placeholder={
                    paymentMethod === 'momo'
                      ? '+250 78... / name@email.com'
                      : 'name@email.com'
                  }
                  className="w-full rounded-[4px] border border-white/15 bg-black/50 px-3.5 py-2 text-sm text-[var(--foreground)] focus:border-[var(--secondary)] focus:outline-none"
                />
              </div>

              {needsShipping && (
                <div>
                  <label className="mb-1 block font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--muted-foreground)]">
                    Shipping Address (Kigali / Global) *
                  </label>
                  <input
                    type="text"
                    required
                    value={buyerAddress}
                    onChange={(e) => setBuyerAddress(e.target.value)}
                    placeholder="Street, City, Country"
                    className="w-full rounded-[4px] border border-white/15 bg-black/50 px-3.5 py-2 text-sm text-[var(--foreground)] focus:border-[var(--secondary)] focus:outline-none"
                  />
                </div>
              )}

              <div className="space-y-1.5 border-t border-white/10 pt-3 text-sm">
                <div className="flex justify-between text-[var(--muted-foreground)]">
                  <span>Subtotal</span>
                  <span className="font-mono">{formatCurrency(subtotalUsd, currency)}</span>
                </div>
                {needsShipping && (
                  <div className="flex justify-between text-[var(--muted-foreground)]">
                    <span>Worldwide Courier</span>
                    <span className="font-mono">{formatCurrency(shippingUsd, currency)}</span>
                  </div>
                )}
                <div className="flex justify-between border-t border-white/10 pt-2 text-base font-extrabold text-[var(--primary)]">
                  <span>Total</span>
                  <span className="font-mono text-[var(--secondary)]">
                    {formatCurrency(totalUsd, currency)}
                  </span>
                </div>
              </div>
            </div>

            <button type="submit" className="btn-primary mt-5 min-h-[2.95rem] w-full text-xs">
              <span className="btn-label">
                Complete Checkout · {formatCurrency(totalUsd, currency)}
              </span>
            </button>
          </form>
        </div>
      )}
    </EditorialModal>
  );
}

import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import {
  ERAS,
  type CartItem,
  type CurrencyCode,
  type EraItem,
  type VentureItem,
} from './data/artistData';
import { AboutSection } from './components/AboutSection';
import { ErasSection } from './components/ErasSection';
import { FooterSection } from './components/FooterSection';
import { GivingSection } from './components/GivingSection';
import { HeroSection } from './components/HeroSection';
import {
  BookingEPKModal,
  CatalogModal,
  EraModal,
  GivingModal,
  TourModal,
  VenturesModal,
} from './components/InteractiveModals';
import { Navbar, NAV_ITEMS } from './components/Navbar';
import { NowPlayingBar } from './components/NowPlayingBar';
import { CartModal, StoreModal } from './components/StoreModals';
import { TestimonialSection } from './components/TestimonialSection';
import { VenturesSection } from './components/VenturesSection';

export function App() {
  const lenisRef = useRef<Lenis | null>(null);
  const [heroWipe, setHeroWipe] = useState(0);
  const [activeSection, setActiveSection] = useState('hero');
  const [selectedEra, setSelectedEra] = useState<EraItem | null>(null);
  const [venturesModal, setVenturesModal] = useState<{
    open: boolean;
    initial?: VentureItem;
  }>({ open: false });
  const [givingModalOpen, setGivingModalOpen] = useState(false);
  const [tourModalOpen, setTourModalOpen] = useState(false);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [catalogModalOpen, setCatalogModalOpen] = useState(false);
  const [storeModalOpen, setStoreModalOpen] = useState(false);
  const [cartModalOpen, setCartModalOpen] = useState(false);

  const [currency, setCurrency] = useState<CurrencyCode>(() => {
    try {
      const saved = localStorage.getItem('theben_currency');
      if (saved === 'USD' || saved === 'RWF' || saved === 'EUR') return saved;
    } catch {
      // ignore
    }
    return 'USD';
  });

  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('theben_cart');
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem('theben_currency', currency);
    } catch {
      // ignore
    }
  }, [currency]);

  useEffect(() => {
    try {
      localStorage.setItem('theben_cart', JSON.stringify(cartItems));
    } catch {
      // ignore
    }
  }, [cartItems]);

  const handleAddToCart = useCallback((item: Omit<CartItem, 'quantity'>) => {
    setCartItems((prev) => {
      const existing = prev.find((p) => p.key === item.key);
      if (existing) {
        return prev.map((p) =>
          p.key === item.key ? { ...p, quantity: p.quantity + 1 } : p
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  }, []);

  const handleUpdateQty = useCallback((key: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((p) =>
          p.key === key ? { ...p, quantity: p.quantity + delta } : p
        )
        .filter((p) => p.quantity > 0)
    );
  }, []);

  const handleRemoveCartItem = useCallback((key: string) => {
    setCartItems((prev) => prev.filter((p) => p.key !== key));
  }, []);

  const handleClearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const anyModalOpen =
    Boolean(selectedEra) ||
    venturesModal.open ||
    givingModalOpen ||
    tourModalOpen ||
    bookingModalOpen ||
    catalogModalOpen ||
    storeModalOpen ||
    cartModalOpen;

  // Initialize Lenis smooth scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Lock page scroll while modals are open; internal modal scrolling uses data-lenis-prevent
  useEffect(() => {
    if (!lenisRef.current) return;
    if (anyModalOpen) {
      lenisRef.current.stop();
      document.body.style.overflow = 'hidden';
    } else {
      lenisRef.current.start();
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [anyModalOpen]);

  useEffect(() => {
    const onScroll = () => {
      const mid = window.innerHeight * 0.45;
      if (window.scrollY < window.innerHeight * 0.5) {
        setActiveSection('hero');
        return;
      }
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_ITEMS[i].sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= mid) {
            setActiveSection(NAV_ITEMS[i].sectionId);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navigateToSection = useCallback((sectionId: string) => {
    if (sectionId === 'hero') {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    const target = document.getElementById(sectionId);
    if (!target) return;

    const isDesktop = window.innerWidth >= 1024;
    const vh = window.innerHeight || 900;

    let offset = 0;
    if (isDesktop && sectionId === 'gallery') {
      offset = vh * 1.05;
    } else if (isDesktop && sectionId === 'about') {
      offset = vh * 0.9;
    }

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset });
    } else {
      const y = target.getBoundingClientRect().top + window.scrollY + offset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  }, []);

  const handleHeroWipeChange = useCallback((wipe: number) => {
    setHeroWipe(wipe);
  }, []);

  return (
    <div className="relative min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <Navbar
        onNavigate={navigateToSection}
        activeSection={activeSection}
        onOpenTour={() => setTourModalOpen(true)}
        onOpenBooking={() => setBookingModalOpen(true)}
        onOpenCatalog={() => setCatalogModalOpen(true)}
        onOpenStore={() => setStoreModalOpen(true)}
        onOpenCart={() => setCartModalOpen(true)}
        cartCount={cartCount}
      />

      <main>
        <HeroSection wipeProgress={heroWipe} onSelectEra={setSelectedEra} />
        <ErasSection
          onSelectEra={setSelectedEra}
          onHeroWipeChange={handleHeroWipeChange}
        />
        <AboutSection />
        <VenturesSection
          onOpenVenturesModal={(initial) =>
            setVenturesModal({ open: true, initial })
          }
        />
        <GivingSection onOpenGivingModal={() => setGivingModalOpen(true)} />
        <TestimonialSection />
      </main>

      <FooterSection
        onNavigate={navigateToSection}
        onOpenTour={() => setTourModalOpen(true)}
        onOpenBooking={() => setBookingModalOpen(true)}
        onOpenStore={() => setStoreModalOpen(true)}
      />

      {/* Persistent Studio Audio Preview & Shop Dock */}
      <NowPlayingBar
        onOpenDiscography={() => setSelectedEra(ERAS[4])}
        onOpenCatalog={() => setCatalogModalOpen(true)}
        onOpenStore={() => setStoreModalOpen(true)}
        onOpenCart={() => setCartModalOpen(true)}
        cartCount={cartCount}
      />

      {/* Editorial Modals */}
      <EraModal
        era={selectedEra}
        onClose={() => setSelectedEra(null)}
        onOpenCatalog={() => setCatalogModalOpen(true)}
        currency={currency}
        onCurrencyChange={setCurrency}
        onAddToCart={handleAddToCart}
      />
      <CatalogModal
        open={catalogModalOpen}
        onClose={() => setCatalogModalOpen(false)}
        currency={currency}
        onCurrencyChange={setCurrency}
        onAddToCart={handleAddToCart}
      />
      <VenturesModal
        open={venturesModal.open}
        initialVenture={venturesModal.initial}
        onClose={() => setVenturesModal({ open: false })}
      />
      <GivingModal
        open={givingModalOpen}
        onClose={() => setGivingModalOpen(false)}
      />
      <TourModal
        open={tourModalOpen}
        onClose={() => setTourModalOpen(false)}
        onOpenBooking={() => setBookingModalOpen(true)}
        currency={currency}
        onCurrencyChange={setCurrency}
        onAddToCart={handleAddToCart}
      />
      <BookingEPKModal
        open={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
      />
      <StoreModal
        open={storeModalOpen}
        onClose={() => setStoreModalOpen(false)}
        currency={currency}
        onCurrencyChange={setCurrency}
        cartCount={cartCount}
        onOpenCart={() => setCartModalOpen(true)}
        onAddToCart={handleAddToCart}
      />
      <CartModal
        open={cartModalOpen}
        onClose={() => setCartModalOpen(false)}
        currency={currency}
        onCurrencyChange={setCurrency}
        items={cartItems}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
        onOpenStore={() => setStoreModalOpen(true)}
      />
    </div>
  );
}

export default App;

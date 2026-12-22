import { useCallback, useEffect, useState } from 'react';
import { PRODUCTS, PackSize, Product } from './data/products';
import {
  CartItem,
  OrderRecord,
  addOrIncrementItem,
  countCartItems,
  getPackPrice,
  updateItemQuantity,
} from './utils/cart';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FlavorShowcase } from './components/FlavorShowcase';
import { LineupSection } from './components/LineupSection';
import { FizzMarquee } from './components/FizzMarquee';
import { IngredientsSection } from './components/IngredientsSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FaqSection } from './components/FaqSection';
import { SubscribeAndFooter } from './components/SubscribeAndFooter';
import { SplashIntro } from './components/SplashIntro';
import { CartDrawer } from './components/CartDrawer';
import { ProductModal } from './components/ProductModal';
import { AccountModal, ContactModal, TeamsModal } from './components/InfoModals';

const CART_STORAGE_KEY = 'colanext_cart_v1';
const ORDERS_STORAGE_KEY = 'colanext_orders_v1';

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [cart, setCart] = useState<CartItem[]>(() => loadJson(CART_STORAGE_KEY, []));
  const [orders, setOrders] = useState<OrderRecord[]>(() => loadJson(ORDERS_STORAGE_KEY, []));
  const [isSubscription, setIsSubscription] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [teamsOpen, setTeamsOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [isDarkNav, setIsDarkNav] = useState(false);
  const [introDone, setIntroDone] = useState(false);

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // ignore storage errors
    }
  }, [orders]);

  // Adapt navbar text color over dark full-bleed sections (Flavor Showcase, Ingredients, Footer)
  useEffect(() => {
    const darkIds = ['flavors', 'ingredients'];
    const handleScroll = () => {
      const probeY = 32;
      let dark = false;
      for (const id of darkIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          dark = true;
          break;
        }
      }
      if (!dark) {
        const footer = document.querySelector('footer[aria-label="Footer"]');
        if (footer) {
          const rect = footer.getBoundingClientRect();
          if (rect.top <= probeY && rect.bottom >= probeY) {
            dark = true;
          }
        }
      }
      setIsDarkNav(dark);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Dynamically set canonical URL and absolute social image URLs for SPA SEO
  useEffect(() => {
    const origin = window.location.origin;
    const canonicalUrl = origin + window.location.pathname;

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    const setMeta = (selector: string, attr: string, value: string) => {
      let el = document.querySelector<HTMLMetaElement>(selector);
      if (!el) {
        el = document.createElement('meta');
        const [k, v] = attr.split('=');
        el.setAttribute(k, v);
        document.head.appendChild(el);
      }
      el.content = value;
    };

    setMeta('meta[property="og:url"]', 'property=og:url', canonicalUrl);
    const absImg = `${origin}/assets/colanext/cola_next_fizz_poster.jpg`;
    setMeta('meta[property="og:image"]', 'property=og:image', absImg);
    setMeta('meta[name="twitter:image"]', 'name=twitter:image', absImg);
  }, []);

  const handleAddToCart = (product: Product, packSize: PackSize, qty = 1) => {
    const unitPricePkr = getPackPrice(product.basePricePkr, packSize);
    setCart((prev) =>
      addOrIncrementItem(
        prev,
        {
          productId: product.id,
          name: product.name,
          volumeLabel: product.volumeLabel,
          image: product.image,
          cardBg: product.cardBg,
          packSize,
          unitPricePkr,
        },
        qty
      )
    );
    setCartOpen(true);
  };

  const handleUpdateQty = (key: string, nextQty: number) => {
    setCart((prev) => updateItemQuantity(prev, key, nextQty));
  };

  const handleRemoveItem = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const handlePlaceOrder = (order: OrderRecord) => {
    setOrders((prev) => [order, ...prev]);
    setCart([]);
  };

  const varietyPack =
    PRODUCTS.find((product) => product.id === 'variety-trio') ?? PRODUCTS[PRODUCTS.length - 1];
  const cartCount = countCartItems(cart);

  return (
    <div className="min-h-screen bg-[#E8E3DE] text-[#2C0C18]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[120] focus:px-4 focus:py-2 focus:rounded-sm focus:bg-[#2C0C18] focus:text-[#FFF3E8] focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>

      <SplashIntro onComplete={handleIntroComplete} />

      <Navbar
        cartCount={cartCount}
        isDarkSurface={isDarkNav}
        onOpenCart={() => setCartOpen(true)}
        onOpenTeams={() => setTeamsOpen(true)}
        onOpenAccount={() => setAccountOpen(true)}
      />

      <main id="main-content">
        <HeroSection
          varietyPack={varietyPack}
          introDone={introDone}
          onQuickBuyVariety={() => handleAddToCart(varietyPack, '12-pack', 1)}
          onSelectVariety={() => setSelectedProduct(varietyPack)}
        />

        <FlavorShowcase
          onAddToCart={(product, size) => handleAddToCart(product, size, 1)}
          onOpenProduct={setSelectedProduct}
        />

        <LineupSection
          products={PRODUCTS}
          onAddToCart={(product, size) => handleAddToCart(product, size, 1)}
          onOpenProduct={setSelectedProduct}
        />

        <FizzMarquee />

        <IngredientsSection />

        <TestimonialsSection />

        <FaqSection onOpenContact={() => setContactOpen(true)} />
      </main>

      <SubscribeAndFooter
        onOpenTeams={() => setTeamsOpen(true)}
        onOpenContact={() => setContactOpen(true)}
      />

      <CartDrawer
        isOpen={cartOpen}
        items={cart}
        isSubscription={isSubscription}
        nextOrderSeed={1042 + orders.length}
        onClose={() => setCartOpen(false)}
        onToggleSubscription={() => setIsSubscription((s) => !s)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onPlaceOrder={handlePlaceOrder}
      />

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      {teamsOpen && <TeamsModal onClose={() => setTeamsOpen(false)} />}
      {contactOpen && <ContactModal onClose={() => setContactOpen(false)} />}
      {accountOpen && (
        <AccountModal orders={orders} onClose={() => setAccountOpen(false)} />
      )}
    </div>
  );
}

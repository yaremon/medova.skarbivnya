import { useEffect, useState } from 'react';
import { PRODUCTS } from './data/products';
import { CartProvider, useCart } from './context/CartContext';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Catalog } from './components/Catalog';
import { TrustStory } from './components/TrustStory';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';

const CHECKOUT_OPEN_KEY = 'medova_skarbnivnya_checkout_open_v1';

function loadCheckoutOpen(hasItems: boolean): boolean {
  if (typeof window === 'undefined' || !hasItems) return false;
  try {
    return window.sessionStorage.getItem(CHECKOUT_OPEN_KEY) === 'true';
  } catch {
    return false;
  }
}

function StorefrontContent() {
  const { totalCount, addItem } = useCart();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(() =>
    loadCheckoutOpen(totalCount > 0)
  );

  useEffect(() => {
    try {
      if (isCheckoutOpen) {
        window.sessionStorage.setItem(CHECKOUT_OPEN_KEY, 'true');
      } else {
        window.sessionStorage.removeItem(CHECKOUT_OPEN_KEY);
      }
    } catch {
      // Ігноруємо обмеження sessionStorage у приватному режимі
    }
  }, [isCheckoutOpen]);

  const handleProceedToCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#1D1D1D]">
      <Header
        cartCount={totalCount}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main className="flex-1">
        <Hero />
        <Catalog products={PRODUCTS} onAddToCart={addItem} />
        <TrustStory />
        <FaqSection />
      </main>

      <Footer />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onProceedToCheckout={handleProceedToCheckout}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <StorefrontContent />
    </CartProvider>
  );
}
import { useState } from 'react';
import { STORE_CONFIG } from './config/store';
import { PRODUCTS } from './data/products';
import type { Product, ProductVariant } from './types/product';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Catalog } from './components/Catalog';

export default function App() {
  const [cartItemsCount, setCartItemsCount] = useState(0);
  const [lastAddedText, setLastAddedText] = useState<string | null>(null);

  const handleAddToCart = (product: Product, variant: ProductVariant) => {
    setCartItemsCount((prev) => prev + 1);
    setLastAddedText(`${product.name} (${variant.volumeLabel}) додано до кошика.`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#1D1D1D]">
      <Header
        cartCount={cartItemsCount}
        onOpenCart={() =>
          setLastAddedText(
            cartItemsCount > 0
              ? `У кошику позицій: ${cartItemsCount}. Повноцінне вікно кошика додамо на Кроці 4.`
              : 'Кошик наразі порожній. Оберіть фасування в каталозі.'
          )
        }
      />

      {lastAddedText && (
        <div className="bg-[#D9822B] text-[#1D1D1D] text-sm py-2.5 px-4 text-center font-medium">
          {lastAddedText}
        </div>
      )}

      <main className="flex-1">
        <Hero />
        <Catalog products={PRODUCTS} onAddToCart={handleAddToCart} />
      </main>

      <footer className="bg-[#1D1D1D] text-[#FAF8F5] py-6 px-4 text-sm">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>{STORE_CONFIG.brandName}</span>
          <span className="text-[#FAF8F5]/70">
            {STORE_CONFIG.instagramHandle} · {STORE_CONFIG.location}
          </span>
        </div>
      </footer>
    </div>
  );
}
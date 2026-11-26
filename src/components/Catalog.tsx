import { useState } from 'react';
import type { Product, ProductCategory, ProductVariant } from '../types/product';
import { ProductCard } from './ProductCard';

interface CatalogProps {
  products: Product[];
  onAddToCart: (product: Product, variant: ProductVariant) => void;
}

type FilterOption = 'all' | ProductCategory;

const FILTER_TABS: { id: FilterOption; label: string }[] = [
  { id: 'all', label: 'Усі позиції' },
  { id: 'creamed', label: 'Крем-мед' },
  { id: 'nuts', label: 'Мед із горіхами' },
  { id: 'classic', label: 'Класичний мед' },
  { id: 'gift_box', label: 'Подарункові бокси' },
];

export function Catalog({ products, onAddToCart }: CatalogProps) {
  const [activeCategory, setActiveCategory] = useState<FilterOption>('all');

  const filteredProducts =
    activeCategory === 'all'
      ? products
      : products.filter((p) => p.category === activeCategory);

  return (
    <section id="catalog" className="max-w-6xl mx-auto px-4 py-14 md:py-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div>
          <p className="text-xs uppercase tracking-widest text-[#D9822B] font-semibold mb-2">
            Асортимент пасіки
          </p>
          <h2
            className="text-2xl sm:text-3xl font-bold text-[#1D1D1D]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Каталог продукції
          </h2>
          <p className="text-sm sm:text-base text-[#5A5550] mt-1 max-w-xl">
            Оберіть об’єм баночки або подарунковий бокс — ціна та статус наявності оновлюються
            миттєво.
          </p>
        </div>

        {/* Фільтри категорій */}
        <div className="flex flex-wrap gap-2">
          {FILTER_TABS.map((tab) => {
            const active = tab.id === activeCategory;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveCategory(tab.id)}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#1D1D1D] text-[#FAF8F5]'
                    : 'bg-white text-[#1D1D1D] border border-[#E5E0D8] hover:border-[#D9822B]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Сітка карток */}
      {filteredProducts.length === 0 ? (
        <div className="rounded-xl border border-[#E5E0D8] bg-white p-8 text-center text-sm text-[#5A5550]">
          У цій категорії поки немає позицій.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      )}
    </section>
  );
}
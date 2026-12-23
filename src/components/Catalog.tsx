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
  { id: 'classic', label: 'Класичний мед' },
  { id: 'creamed', label: 'Крем-мед' },
  { id: 'nuts', label: 'Мед із горіхами' },
  { id: 'gift_box', label: 'Подарункові бокси' },
];

function ProductDetailModal({
  product,
  onClose,
  onAddToCart,
}: {
  product: Product;
  onClose: () => void;
  onAddToCart: (product: Product, variant: ProductVariant) => void;
}) {
  const [selectedVariantId, setSelectedVariantId] = useState<string>(
    product.variants[0]?.id ?? ''
  );
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);

  const selectedVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];

  if (!selectedVariant) return null;

  const isOutOfStock = selectedVariant.stockStatus === 'out_of_stock';
  const isPreorder = selectedVariant.stockStatus === 'preorder';

  const handleAdd = () => {
    if (isOutOfStock) return;
    onAddToCart(product, selectedVariant);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1200);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-xl bg-[#1E1B18] text-[#EFEAE2] border border-[#2E2924] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 border-b border-[#2E2924] flex items-center justify-between">
          <span className="text-xs text-[#A89F94]">
            Врожай {product.harvestYear}, скло та чорна матова кришка
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрити"
            className="w-8 h-8 rounded-lg border border-[#2E2924] hover:border-[#D4882A] flex items-center justify-center text-sm cursor-pointer"
          >
            ✕
          </button>
        </div>

        <div className="p-5 sm:p-6 overflow-y-auto grid sm:grid-cols-12 gap-6">
          <div className="sm:col-span-5">
            <div className="aspect-[4/5] w-full rounded-lg overflow-hidden bg-[#141210] border border-[#2E2924] flex items-center justify-center">
              {!imageFailed && product.imageUrl ? (
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  onError={() => setImageFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-xs text-[#A89F94] px-4 text-center">
                  {product.imageUrl}
                </span>
              )}
            </div>
          </div>

          <div className="sm:col-span-7 flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <h3
                className="text-3xl font-semibold text-[#EFEAE2] leading-tight"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {product.name}
              </h3>

              <p className="text-sm text-[#A89F94] leading-relaxed">
                {product.shortDescription}
              </p>

              <div className="space-y-1.5">
                <div className="text-xs font-medium text-[#EFEAE2]">Склад</div>
                <p className="text-xs text-[#A89F94] leading-relaxed">
                  {product.ingredients}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {product.tastingNotes.map((note) => (
                  <span
                    key={note}
                    className="text-xs px-2.5 py-1 rounded-md bg-[#141210] border border-[#2E2924] text-[#EFEAE2]/85"
                  >
                    {note}
                  </span>
                ))}
              </div>

              <div className="space-y-2 pt-1">
                <div className="text-xs font-medium text-[#EFEAE2]">Об’єм</div>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((variant) => {
                    const isSelected = variant.id === selectedVariant.id;
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        onClick={() => setSelectedVariantId(variant.id)}
                        className={`px-3 py-1.5 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#EFEAE2] text-[#141210] border-[#EFEAE2]'
                            : 'bg-[#141210] text-[#A89F94] border-[#2E2924] hover:border-[#D4882A] hover:text-[#EFEAE2]'
                        }`}
                      >
                        {variant.volumeLabel}
                      </button>
                    );
                  })}
                </div>
              </div>

              {selectedVariant.preorderNote && isPreorder && (
                <p className="text-xs text-[#D4882A]">{selectedVariant.preorderNote}</p>
              )}
            </div>

            <div className="pt-4 border-t border-[#2E2924] flex items-center justify-between gap-4">
              <div>
                <div className="text-xs text-[#A89F94]">
                  Вага нетто: {selectedVariant.weightGrams} г
                </div>
                <div className="text-2xl font-semibold text-[#EFEAE2]">
                  {selectedVariant.priceUah} грн
                </div>
              </div>

              <button
                type="button"
                disabled={isOutOfStock}
                onClick={handleAdd}
                className={`px-5 py-3 rounded-lg text-sm font-semibold transition-colors ${
                  isOutOfStock
                    ? 'bg-[#2E2924] text-[#A89F94] cursor-not-allowed'
                    : 'bg-[#D4882A] hover:bg-[#BE7620] text-[#141210] cursor-pointer'
                }`}
              >
                {isOutOfStock
                  ? 'Немає в наявності'
                  : addedFeedback
                    ? 'Додано ✓'
                    : isPreorder
                      ? 'Передзамовити'
                      : 'У кошик'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Catalog({ products, onAddToCart }: CatalogProps) {
  const [activeCategory, setActiveCategory] = useState<FilterOption>('all');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const filteredProducts =
    activeCategory === 'all'
      ? products
      : products.filter((p) => p.category === activeCategory);

  return (
    <section id="catalog" className="max-w-6xl mx-auto px-4 py-12 md:py-16">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div>
          <h2
            className="text-3xl sm:text-4xl font-semibold text-[#EFEAE2]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Каталог
          </h2>
          <p className="text-sm sm:text-base text-[#A89F94] mt-1">
            Оберіть об’єм на картці або натисніть на фото, щоб переглянути склад.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {FILTER_TABS.map((tab) => {
            const active = tab.id === activeCategory;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveCategory(tab.id)}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer border ${
                  active
                    ? 'bg-[#EFEAE2] text-[#141210] border-[#EFEAE2]'
                    : 'bg-[#1E1B18] text-[#A89F94] border-[#2E2924] hover:border-[#D4882A] hover:text-[#EFEAE2]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="rounded-xl border border-[#2E2924] bg-[#1E1B18] p-8 text-center text-sm text-[#A89F94]">
          У цій категорії поки немає позицій.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
              onOpenDetails={setSelectedProduct}
            />
          ))}
        </div>
      )}

      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={onAddToCart}
        />
      )}
    </section>
  );
}
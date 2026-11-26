import { useState } from 'react';
import type { Product, ProductVariant } from '../types/product';
import { StockBadge } from './StockBadge';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product, variant: ProductVariant) => void;
}

const CATEGORY_LABELS: Record<Product['category'], string> = {
  classic: 'Класичний мед',
  creamed: 'Крем-мед',
  nuts: 'Мед із горіхами',
  gift_box: 'Подарунковий бокс',
};

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const [selectedVariantId, setSelectedVariantId] = useState<string>(
    product.variants[0]?.id ?? ''
  );
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);

  const selectedVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];

  if (!selectedVariant) {
    return null;
  }

  const isOutOfStock = selectedVariant.stockStatus === 'out_of_stock';
  const isPreorder = selectedVariant.stockStatus === 'preorder';

  const handleAction = () => {
    if (isOutOfStock) return;
    onAddToCart(product, selectedVariant);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1200);
  };

  return (
    <article className="rounded-2xl border border-[#E5E0D8] bg-white overflow-hidden flex flex-col justify-between shadow-xs hover:border-[#D9822B]/60 transition-colors">
      <div>
        {/* Візуальний блок: реальне фото з public/images або темна вінтажна етикетка */}
        <div className="bg-[#1D1D1D] text-[#FAF8F5] border-b border-[#333333] relative">
          {!imageFailed && product.imageUrl && (
            <div className="h-48 w-full overflow-hidden bg-[#242321]">
              <img
                src={product.imageUrl}
                alt={product.name}
                loading="lazy"
                onError={() => setImageFailed(true)}
                className="w-full h-full object-cover object-center"
              />
            </div>
          )}

          <div className="p-5">
            <div className="flex items-center justify-between gap-2 mb-2.5">
              <span className="text-[11px] uppercase tracking-wider text-[#D9822B] font-semibold">
                {CATEGORY_LABELS[product.category]}
              </span>
              {product.badge && (
                <span className="text-[11px] px-2 py-0.5 rounded bg-[#FAF8F5]/10 text-[#FAF8F5]/85">
                  {product.badge}
                </span>
              )}
            </div>

            <h3
              className="text-xl font-bold text-[#FAF8F5] leading-snug"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {product.name}
            </h3>
            <p className="text-xs text-[#FAF8F5]/60 mt-1">
              Врожай {product.harvestYear} · Тара: скло / чорна матова кришка
            </p>
          </div>
        </div>

        {/* Основний контент картки */}
        <div className="p-5 space-y-4">
          <p className="text-sm text-[#5A5550] leading-relaxed">
            {product.shortDescription}
          </p>

          {/* Смакові ноти */}
          <div className="flex flex-wrap gap-1.5">
            {product.tastingNotes.map((note) => (
              <span
                key={note}
                className="text-[11px] px-2.5 py-0.5 rounded-full bg-[#FAF8F5] border border-[#E5E0D8] text-[#1D1D1D]"
              >
                {note}
              </span>
            ))}
          </div>

          {/* Вибір фасування */}
          <div className="space-y-2 pt-1">
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#1D1D1D]">
              Оберіть фасування
            </label>
            <div className="flex flex-wrap gap-2">
              {product.variants.map((variant) => {
                const isSelected = variant.id === selectedVariant.id;
                return (
                  <button
                    key={variant.id}
                    type="button"
                    onClick={() => setSelectedVariantId(variant.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#1D1D1D] text-[#FAF8F5] border-[#1D1D1D]'
                        : 'bg-[#FAF8F5] text-[#1D1D1D] border-[#E5E0D8] hover:border-[#D9822B]'
                    }`}
                  >
                    {variant.volumeLabel}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Статус наявності обраного фасування */}
          <div className="pt-1">
            <StockBadge
              status={selectedVariant.stockStatus}
              preorderNote={selectedVariant.preorderNote}
            />
          </div>
        </div>
      </div>

      {/* Нижній блок ціни та дії */}
      <div className="px-5 py-4 bg-[#FAF8F5]/70 border-t border-[#E5E0D8] flex items-center justify-between gap-3">
        <div>
          <div className="text-[11px] text-[#5A5550]">
            Вага нетто: {selectedVariant.weightGrams} г
          </div>
          <div className="text-xl font-bold text-[#1D1D1D]">
            {selectedVariant.priceUah} грн
          </div>
        </div>

        <button
          type="button"
          disabled={isOutOfStock}
          onClick={handleAction}
          className={`px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
            isOutOfStock
              ? 'bg-[#E5E0D8] text-[#7A746E] cursor-not-allowed'
              : isPreorder
                ? 'bg-[#1D1D1D] hover:bg-[#333333] text-[#FAF8F5] cursor-pointer'
                : 'bg-[#D9822B] hover:bg-[#C06E1E] text-[#1D1D1D] cursor-pointer'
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
    </article>
  );
}
import { useState } from 'react';
import type { Product, ProductVariant } from '../types/product';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product, variant: ProductVariant) => void;
  onOpenDetails: (product: Product) => void;
}

function getShortVolume(label: string): string {
  return label.split('(')[0].trim();
}

export function ProductCard({ product, onAddToCart, onOpenDetails }: ProductCardProps) {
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

  const handleAction = () => {
    if (isOutOfStock) return;
    onAddToCart(product, selectedVariant);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1200);
  };

  return (
    <article className="rounded-xl border border-[#2E2924] bg-[#1E1B18] overflow-hidden flex flex-col justify-between transition-colors hover:border-[#D4882A]/50">
      <div>
        {/* Фото 4:5 — клік відкриває деталі товару */}
        <button
          type="button"
          onClick={() => onOpenDetails(product)}
          className="block w-full aspect-[4/5] bg-[#181512] overflow-hidden relative cursor-pointer text-left group"
          aria-label={`Детальніше про ${product.name}`}
        >
          {!imageFailed && product.imageUrl ? (
            <img
              src={product.imageUrl}
              alt={product.name}
              loading="lazy"
              onError={() => setImageFailed(true)}
              className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
              <span
                className="text-xl text-[#EFEAE2]/80"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {product.name}
              </span>
              <span className="text-[11px] text-[#A89F94] mt-2">
                {product.imageUrl}
              </span>
            </div>
          )}

          {(isOutOfStock || isPreorder) && (
            <span
              className={`absolute top-3 left-3 text-xs px-2.5 py-1 rounded-md font-medium ${
                isOutOfStock
                  ? 'bg-[#141210]/90 text-[#A89F94] border border-[#2E2924]'
                  : 'bg-[#141210]/90 text-[#D4882A] border border-[#D4882A]/40'
              }`}
            >
              {isOutOfStock ? 'Немає в наявності' : 'Передзамовлення'}
            </span>
          )}
        </button>

        {/* Мінімалістичний блок інформації */}
        <div className="p-4 sm:p-5 space-y-4">
          <div className="flex items-start justify-between gap-2">
            <button
              type="button"
              onClick={() => onOpenDetails(product)}
              className="text-left cursor-pointer group"
            >
              <h3
                className="text-2xl font-semibold text-[#EFEAE2] leading-snug group-hover:text-[#D4882A] transition-colors"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {product.name}
              </h3>
            </button>
          </div>

          {/* Короткий вибір об’єму */}
          <div className="flex flex-wrap gap-1.5">
            {product.variants.map((variant) => {
              const isSelected = variant.id === selectedVariant.id;
              return (
                <button
                  key={variant.id}
                  type="button"
                  onClick={() => setSelectedVariantId(variant.id)}
                  className={`px-2.5 py-1.5 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#EFEAE2] text-[#141210] border-[#EFEAE2]'
                      : 'bg-[#141210] text-[#A89F94] border-[#2E2924] hover:border-[#D4882A] hover:text-[#EFEAE2]'
                  }`}
                >
                  {getShortVolume(variant.volumeLabel)}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Нижній рядок: ціна + У кошик */}
      <div className="px-4 sm:px-5 py-4 border-t border-[#2E2924] flex items-center justify-between gap-3">
        <div>
          <div className="text-xl font-semibold text-[#EFEAE2]">
            {selectedVariant.priceUah} грн
          </div>
          <button
            type="button"
            onClick={() => onOpenDetails(product)}
            className="text-xs text-[#A89F94] hover:text-[#D4882A] transition-colors cursor-pointer"
          >
            Склад і опис
          </button>
        </div>

        <button
          type="button"
          disabled={isOutOfStock}
          onClick={handleAction}
          className={`px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
            isOutOfStock
              ? 'bg-[#2E2924] text-[#A89F94] cursor-not-allowed'
              : 'bg-[#D4882A] hover:bg-[#BE7620] text-[#141210] cursor-pointer'
          }`}
        >
          {isOutOfStock
            ? 'Закінчився'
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
import type { StockStatus } from '../types/product';

interface StockBadgeProps {
  status: StockStatus;
  preorderNote?: string;
}

export function StockBadge({ status, preorderNote }: StockBadgeProps) {
  if (status === 'in_stock') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full bg-emerald-950/10 text-emerald-900 border border-emerald-700/25">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
        В наявності
      </span>
    );
  }

  if (status === 'preorder') {
    return (
      <div className="space-y-1">
        <span className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full bg-[#D9822B]/15 text-[#9A5512] border border-[#D9822B]/35">
          <span className="w-1.5 h-1.5 rounded-full bg-[#D9822B]" />
          Передзамовлення
        </span>
        {preorderNote && (
          <p className="text-[11px] text-[#5A5550] leading-snug">{preorderNote}</p>
        )}
      </div>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full bg-[#1D1D1D]/10 text-[#5A5550] border border-[#1D1D1D]/15">
      <span className="w-1.5 h-1.5 rounded-full bg-[#7A746E]" />
      Немає в наявності
    </span>
  );
}
import { useCart } from '../context/CartContext';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onProceedToCheckout: () => void;
}

export function CartDrawer({
  isOpen,
  onClose,
  onProceedToCheckout,
}: CartDrawerProps) {
  const {
    items,
    totalCount,
    totalPriceUah,
    totalWeightGrams,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-label="Кошик замовлення"
    >
      {/* Клік по затемненню закриває кошик */}
      <div className="flex-1" onClick={onClose} />

      <aside className="w-full max-w-md bg-[#FAF8F5] text-[#1D1D1D] h-full flex flex-col justify-between shadow-2xl border-l border-[#E5E0D8]">
        {/* Верхня панель кошика */}
        <div className="px-5 py-4 bg-[#1D1D1D] text-[#FAF8F5] flex items-center justify-between border-b border-[#333333]">
          <div>
            <h2 className="text-lg font-bold">Кошик</h2>
            <p className="text-xs text-[#FAF8F5]/65">
              Позицій: {totalCount} · Вага меду/наповнення: ≈ {totalWeightGrams} г
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрити кошик"
            className="w-8 h-8 rounded-lg border border-[#333333] hover:border-[#D9822B] flex items-center justify-center text-sm cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Список товарів */}
        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          {items.length === 0 ? (
            <div className="rounded-xl border border-[#E5E0D8] bg-white p-8 text-center space-y-2">
              <p className="font-semibold text-[#1D1D1D]">Кошик поки порожній</p>
              <p className="text-sm text-[#5A5550]">
                Оберіть мед, крем-мед, горіхи або подарунковий бокс у каталозі.
              </p>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.key}
                className="rounded-xl border border-[#E5E0D8] bg-white p-4 flex flex-col gap-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-semibold text-sm text-[#1D1D1D]">
                      {item.productName}
                    </h3>
                    <p className="text-xs text-[#5A5550] mt-0.5">
                      {item.volumeLabel} · {item.unitPriceUah} грн / шт.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(item.key)}
                    className="text-xs text-[#5A5550] hover:text-red-700 cursor-pointer"
                  >
                    Видалити
                  </button>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-[#E5E0D8]/70">
                  <div className="inline-flex items-center rounded-lg border border-[#E5E0D8] bg-[#FAF8F5]">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.key, item.quantity - 1)}
                      aria-label="Зменшити кількість"
                      className="px-2.5 py-1 text-sm font-bold hover:text-[#D9822B] cursor-pointer"
                    >
                      −
                    </button>
                    <span className="px-3 py-1 text-xs font-semibold">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.key, item.quantity + 1)}
                      aria-label="Збільшити кількість"
                      className="px-2.5 py-1 text-sm font-bold hover:text-[#D9822B] cursor-pointer"
                    >
                      +
                    </button>
                  </div>

                  <div className="font-bold text-sm text-[#1D1D1D]">
                    {item.unitPriceUah * item.quantity} грн
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Підсумок та кнопка оформлення */}
        {items.length > 0 && (
          <div className="p-5 bg-white border-t border-[#E5E0D8] space-y-4">
            <div className="space-y-1 text-sm">
              <div className="flex justify-between text-[#5A5550]">
                <span>Орієнтовна вага нетто</span>
                <span>{totalWeightGrams} г</span>
              </div>
              <div className="flex justify-between text-base font-bold text-[#1D1D1D] pt-1">
                <span>Разом до оформлення</span>
                <span>{totalPriceUah} грн</span>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={onProceedToCheckout}
                className="w-full py-3 rounded-lg bg-[#D9822B] hover:bg-[#C06E1E] text-[#1D1D1D] font-semibold text-sm transition-colors cursor-pointer"
              >
                Перейти до оформлення
              </button>
              <button
                type="button"
                onClick={clearCart}
                className="w-full py-2 rounded-lg border border-[#E5E0D8] text-xs text-[#5A5550] hover:text-[#1D1D1D] cursor-pointer"
              >
                Очистити кошик
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
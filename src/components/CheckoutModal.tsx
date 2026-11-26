import { useState, type FormEvent } from 'react';
import { STORE_CONFIG } from '../config/store';
import { useCart } from '../context/CartContext';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type DeliveryMethod = 'lviv_pickup' | 'nova_poshta';

interface LocalOrderRecord {
  id: string;
  createdAt: string;
  customerName: string;
  phone: string;
  deliveryMethod: DeliveryMethod;
  deliveryDetails: string;
  comment: string;
  totalPriceUah: number;
  mode: 'local_preview';
  items: {
    productName: string;
    volumeLabel: string;
    quantity: number;
    unitPriceUah: number;
  }[];
}

const LOCAL_ORDERS_KEY = 'medova_skarbnivnya_local_orders_v1';

export function CheckoutModal({ isOpen, onClose }: CheckoutModalProps) {
  const { items, totalPriceUah, clearCart } = useCart();

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>('lviv_pickup');
  const [deliveryDetails, setDeliveryDetails] = useState('');
  const [comment, setComment] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submittedOrder, setSubmittedOrder] = useState<LocalOrderRecord | null>(null);

  if (!isOpen) return null;

  const validatePhone = (raw: string) => {
    const digits = raw.replace(/\D/g, '');
    return digits.length >= 10 && digits.length <= 13;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (items.length === 0) {
      setErrorMessage('Кошик порожній — додайте хоча б одну позицію.');
      return;
    }

    if (customerName.trim().length < 2) {
      setErrorMessage('Вкажіть ваше ім’я (мінімум 2 символи).');
      return;
    }

    if (!validatePhone(phone)) {
      setErrorMessage('Вкажіть коректний номер телефону (наприклад, +380 67 000 00 00).');
      return;
    }

    if (deliveryMethod === 'nova_poshta' && deliveryDetails.trim().length < 4) {
      setErrorMessage('Для Нової Пошти вкажіть місто та номер відділення або поштомату.');
      return;
    }

    const order: LocalOrderRecord = {
      id: `LOCAL-${Date.now().toString().slice(-6)}`,
      createdAt: new Date().toLocaleString('uk-UA'),
      customerName: customerName.trim(),
      phone: phone.trim(),
      deliveryMethod,
      deliveryDetails:
        deliveryDetails.trim() ||
        (deliveryMethod === 'lviv_pickup' ? 'Львів — локальна передача / самовивіз' : ''),
      comment: comment.trim(),
      totalPriceUah,
      mode: 'local_preview',
      items: items.map((i) => ({
        productName: i.productName,
        volumeLabel: i.volumeLabel,
        quantity: i.quantity,
        unitPriceUah: i.unitPriceUah,
      })),
    };

    try {
      const existingRaw = window.localStorage.getItem(LOCAL_ORDERS_KEY);
      const existing: LocalOrderRecord[] = existingRaw ? JSON.parse(existingRaw) : [];
      window.localStorage.setItem(
        LOCAL_ORDERS_KEY,
        JSON.stringify([order, ...existing])
      );
    } catch {
      // Ігноруємо помилки локального сховища
    }

    setSubmittedOrder(order);
    clearCart();
  };

  const handleResetAndClose = () => {
    setSubmittedOrder(null);
    setErrorMessage(null);
    setCustomerName('');
    setPhone('');
    setDeliveryDetails('');
    setComment('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65"
      role="dialog"
      aria-modal="true"
      aria-label="Оформлення замовлення"
    >
      <div className="w-full max-w-lg rounded-2xl bg-[#FAF8F5] text-[#1D1D1D] border border-[#E5E0D8] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        {/* Шапка модального вікна */}
        <div className="px-6 py-4 bg-[#1D1D1D] text-[#FAF8F5] flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold">Оформлення замовлення</h2>
            <p className="text-xs text-[#D9822B]">
              {STORE_CONFIG.isLiveMode
                ? 'Онлайн-оформлення'
                : 'Локальний режим · Оплата не списується, ФОП не потрібно'}
            </p>
          </div>
          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Закрити вікно"
            className="w-8 h-8 rounded-lg border border-[#333333] hover:border-[#D9822B] flex items-center justify-center text-sm cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Тіло форми або екран підтвердження */}
        <div className="p-6 overflow-y-auto space-y-4">
          {submittedOrder ? (
            <div className="space-y-4">
              <div className="rounded-xl border border-emerald-700/25 bg-emerald-950/5 p-4 space-y-1.5">
                <p className="text-xs uppercase tracking-wider text-emerald-800 font-semibold">
                  Локальний запис створено
                </p>
                <h3 className="text-lg font-bold text-[#1D1D1D]">
                  Заявка № {submittedOrder.id}
                </h3>
                <p className="text-sm text-[#5A5550]">
                  Дані збережено у браузері (`localStorage`) для перевірки сценарію. Реальна
                  відправка в Telegram, база даних та платіжний шлюз будуть підключені пізніше.
                </p>
              </div>

              <div className="rounded-xl border border-[#E5E0D8] bg-white p-4 text-sm space-y-2">
                <div className="flex justify-between">
                  <span className="text-[#5A5550]">Клієнт:</span>
                  <span className="font-medium">{submittedOrder.customerName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#5A5550]">Телефон:</span>
                  <span className="font-medium">{submittedOrder.phone}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#5A5550]">Доставка:</span>
                  <span className="font-medium">
                    {submittedOrder.deliveryMethod === 'lviv_pickup'
                      ? 'Львів (самовивіз / передача)'
                      : 'Нова Пошта'}
                  </span>
                </div>
                <div className="flex justify-between pt-2 border-t border-[#E5E0D8] font-bold">
                  <span>Сума замовлення:</span>
                  <span>{submittedOrder.totalPriceUah} грн</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleResetAndClose}
                className="w-full py-3 rounded-lg bg-[#1D1D1D] hover:bg-[#333333] text-[#FAF8F5] font-semibold text-sm cursor-pointer"
              >
                Повернутися до каталогу
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {/* Інформаційна плашка локального режиму */}
              <div className="rounded-xl border border-[#D9822B]/35 bg-[#D9822B]/10 p-3.5 text-xs text-[#1D1D1D] leading-relaxed">
                <strong>Локальний режим:</strong> на цьому етапі немає онлайн-оплати (Plata by
                Mono / WayForPay) та не вимагається ФОП. Коли вийдеш у продакшн — цей блок
                підключить реальну оплату без зміни вітрини.
              </div>

              {errorMessage && (
                <div className="rounded-xl border border-red-300 bg-red-50 p-3 text-xs text-red-800 font-medium">
                  {errorMessage}
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
                  Ваше ім’я *
                </label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Наприклад, Ярема"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5E0D8] bg-white text-sm focus:outline-none focus:border-[#D9822B]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
                  Номер телефону *
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+380 (67) 000-00-00"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5E0D8] bg-white text-sm focus:outline-none focus:border-[#D9822B]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
                  Спосіб отримання
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setDeliveryMethod('lviv_pickup')}
                    className={`p-3 rounded-lg border text-left text-xs font-medium transition-colors cursor-pointer ${
                      deliveryMethod === 'lviv_pickup'
                        ? 'bg-[#1D1D1D] text-[#FAF8F5] border-[#1D1D1D]'
                        : 'bg-white text-[#1D1D1D] border-[#E5E0D8] hover:border-[#D9822B]'
                    }`}
                  >
                    Львів · Самовивіз / передача
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeliveryMethod('nova_poshta')}
                    className={`p-3 rounded-lg border text-left text-xs font-medium transition-colors cursor-pointer ${
                      deliveryMethod === 'nova_poshta'
                        ? 'bg-[#1D1D1D] text-[#FAF8F5] border-[#1D1D1D]'
                        : 'bg-white text-[#1D1D1D] border-[#E5E0D8] hover:border-[#D9822B]'
                    }`}
                  >
                    Нова Пошта (по Україні)
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
                  {deliveryMethod === 'nova_poshta'
                    ? 'Місто та № відділення / поштомату *'
                    : 'Район або побажання щодо передачі у Львові'}
                </label>
                <input
                  type="text"
                  value={deliveryDetails}
                  onChange={(e) => setDeliveryDetails(e.target.value)}
                  placeholder={
                    deliveryMethod === 'nova_poshta'
                      ? 'Наприклад, Львів, відділення № 12'
                      : 'Наприклад, центр / домовимось телефоном'
                  }
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5E0D8] bg-white text-sm focus:outline-none focus:border-[#D9822B]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
                  Коментар до замовлення
                </label>
                <textarea
                  rows={2}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Побажання щодо подарункового боксу або часу зв’язку..."
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5E0D8] bg-white text-sm focus:outline-none focus:border-[#D9822B]"
                />
              </div>

              <div className="pt-3 border-t border-[#E5E0D8] flex items-center justify-between">
                <span className="text-sm text-[#5A5550]">До сплати (локальний тест):</span>
                <span className="text-lg font-bold text-[#1D1D1D]">{totalPriceUah} грн</span>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-lg bg-[#D9822B] hover:bg-[#C06E1E] text-[#1D1D1D] font-semibold text-sm transition-colors cursor-pointer"
              >
                Створити локальну заявку
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
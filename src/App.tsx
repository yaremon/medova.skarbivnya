import { STORE_CONFIG } from './config/store';
import { PRODUCTS } from './data/products';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#1D1D1D]">
      {/* Каркас верхньої панелі */}
      <header className="bg-[#1D1D1D] text-[#FAF8F5] border-b border-[#333333]">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between gap-4">
          <span className="font-semibold tracking-wide text-lg">
            {STORE_CONFIG.brandName}
          </span>
          <span className="text-xs px-2.5 py-1 rounded bg-[#D9822B] text-[#1D1D1D] font-medium">
            {STORE_CONFIG.isLiveMode ? 'Продакшн-режим' : 'Локальний режим · Без оплати'}
          </span>
        </div>
      </header>

      {/* Центральний блок каркаса */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-12">
        <div className="rounded-xl border border-[#E5E0D8] bg-white p-6 md:p-8 shadow-xs">
          <p className="text-xs uppercase tracking-widest text-[#D9822B] font-semibold mb-2">
            Фаза 1 · Крок 2 (Каркас)
          </p>
          <h1 className="text-2xl md:text-3xl font-bold text-[#1D1D1D] mb-3">
            {STORE_CONFIG.brandName} — {STORE_CONFIG.location}
          </h1>
          <p className="text-[#5A5550] mb-6 max-w-2xl">
            Базовий каркас підключено. Дані з каталогу завантажено успішно: позицій у списку —{' '}
            <strong className="text-[#1D1D1D]">{PRODUCTS.length}</strong>. Онлайн-оплата та ФОП зараз
            вимкнені й залишаються готовими до підключення пізніше.
          </p>

          <ul className="space-y-2 text-sm text-[#1D1D1D]">
            {PRODUCTS.map((item) => (
              <li
                key={item.id}
                className="flex items-center justify-between py-2 border-b border-[#E5E0D8] last:border-b-0"
              >
                <span>{item.name}</span>
                <span className="text-[#5A5550]">
                  фасувань: {item.variants.length}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </main>

      {/* Каркас підвалу */}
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
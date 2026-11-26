import { STORE_CONFIG } from '../config/store';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#1D1D1D] text-[#FAF8F5] border-t border-[#333333]">
      <div className="max-w-6xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
        <div className="space-y-2">
          <div
            className="text-lg font-bold text-[#FAF8F5]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {STORE_CONFIG.brandName}
          </div>
          <p className="text-[#FAF8F5]/70 leading-relaxed">
            Крафтовий мед, крем-мед, мед із горіхами та подарункові бокси з сімейної пасіки на 15
            вуликів.
          </p>
        </div>

        <div className="space-y-2">
          <div className="text-xs uppercase tracking-wider text-[#D9822B] font-semibold">
            Навігація
          </div>
          <ul className="space-y-1.5 text-[#FAF8F5]/80">
            <li>
              <a href="#catalog" className="hover:text-[#D9822B] transition-colors">
                Каталог продукції
              </a>
            </li>
            <li>
              <a href="#story" className="hover:text-[#D9822B] transition-colors">
                Про пасіку
              </a>
            </li>
            <li>
              <a href="#faq" className="hover:text-[#D9822B] transition-colors">
                Питання та доставка
              </a>
            </li>
          </ul>
        </div>

        <div className="space-y-2">
          <div className="text-xs uppercase tracking-wider text-[#D9822B] font-semibold">
            Контакти та режим
          </div>
          <p className="text-[#FAF8F5]/80">{STORE_CONFIG.location}</p>
          <p className="text-[#FAF8F5]/80">Instagram: {STORE_CONFIG.instagramHandle}</p>
          <p className="text-xs text-[#FAF8F5]/60 pt-1">
            {STORE_CONFIG.isLiveMode
              ? 'Онлайн-прийом замовлень увімкнено'
              : 'Локальна збірка (без ФОП та онлайн-оплати)'}
          </p>
        </div>
      </div>

      <div className="border-t border-[#333333] py-4 px-4 text-xs text-[#FAF8F5]/55">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>© {year} {STORE_CONFIG.brandName}</span>
          <span>Усі права захищено</span>
        </div>
      </div>
    </footer>
  );
}
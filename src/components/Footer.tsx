import { STORE_CONFIG } from '../config/store';

export function Footer() {
  const year = new Date().getFullYear();
  const instagramUsername = STORE_CONFIG.instagramHandle.replace(/^@/, '');

  return (
    <footer className="bg-[#0E0C0A] text-[#EFEAE2] border-t border-[#2E2924]">
      <div className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
        <div className="space-y-2.5">
          <div
            className="text-xl font-semibold text-[#EFEAE2]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {STORE_CONFIG.brandName}
          </div>
          <p className="text-[#A89F94] leading-relaxed">
            Крафтовий мед, крем-мед, смажені горіхи в меду та подарункові бокси.
            Фасуємо вручну у склі на Львівщині.
          </p>
        </div>

        <div className="space-y-2.5">
          <div className="text-xs uppercase tracking-wider text-[#D4882A] font-semibold">
            Навігація
          </div>
          <ul className="space-y-2 text-[#A89F94]">
            <li>
              <a href="#catalog" className="hover:text-[#EFEAE2] transition-colors">
                Каталог продукції
              </a>
            </li>
            <li>
              <a href="#story" className="hover:text-[#EFEAE2] transition-colors">
                Про пасіку
              </a>
            </li>
            <li>
              <a href="#faq" className="hover:text-[#EFEAE2] transition-colors">
                Доставка і питання
              </a>
            </li>
          </ul>
        </div>

        <div className="space-y-2.5">
          <div className="text-xs uppercase tracking-wider text-[#D4882A] font-semibold">
            Контакти та доставка
          </div>
          <p className="text-[#A89F94]">{STORE_CONFIG.location}</p>
          <p className="text-[#A89F94]">
            Instagram:{' '}
            <a
              href={`https://instagram.com/${instagramUsername}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#EFEAE2] hover:text-[#D4882A] transition-colors"
            >
              {STORE_CONFIG.instagramHandle}
            </a>
          </p>
          <p className="text-xs text-[#A89F94]/75 pt-1">
            Самовивіз у Львові та відправка Новою Поштою по Україні
          </p>
        </div>
      </div>

      <div className="border-t border-[#2E2924] py-4 px-4 text-xs text-[#A89F94]/70">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>© {year} {STORE_CONFIG.brandName}</span>
          <span>Усі права захищено</span>
        </div>
      </div>
    </footer>
  );
}
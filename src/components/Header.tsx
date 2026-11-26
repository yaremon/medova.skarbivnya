import { useState } from 'react';
import { STORE_CONFIG } from '../config/store';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
}

export function Header({ cartCount, onOpenCart }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: '#catalog', label: 'Каталог' },
    { href: '#story', label: 'Про пасіку' },
    { href: '#faq', label: 'Питання та доставка' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#1D1D1D]/95 backdrop-blur-xs text-[#FAF8F5] border-b border-[#333333]">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        <a href="#" className="flex items-center gap-2.5 group">
          <span
            aria-hidden="true"
            className="w-8 h-8 rounded-full border border-[#D9822B]/60 flex items-center justify-center text-[#D9822B] text-sm font-serif"
          >
            МС
          </span>
          <div className="flex flex-col">
            <span className="font-semibold tracking-wide text-base sm:text-lg leading-none group-hover:text-[#D9822B] transition-colors">
              {STORE_CONFIG.brandName}
            </span>
            <span className="text-[11px] text-[#FAF8F5]/60 mt-0.5 hidden sm:inline">
              Сімейна пасіка · Львівщина
            </span>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-7 text-sm text-[#FAF8F5]/80">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#D9822B] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {!STORE_CONFIG.isLiveMode && (
            <span className="hidden lg:inline-block text-[11px] px-2.5 py-1 rounded-full border border-[#D9822B]/40 text-[#D9822B]">
              Демо-вітрина
            </span>
          )}

          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#D9822B] hover:bg-[#C06E1E] text-[#1D1D1D] font-semibold text-sm transition-colors cursor-pointer"
          >
            <span>Кошик</span>
            <span className="px-1.5 py-0.5 text-xs rounded bg-[#1D1D1D] text-[#FAF8F5] font-bold">
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Відкрити меню"
            className="md:hidden p-2 rounded-lg border border-[#333333] text-[#FAF8F5] hover:border-[#D9822B] transition-colors"
          >
            {mobileMenuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav className="md:hidden border-t border-[#333333] bg-[#1D1D1D] px-4 py-3 flex flex-col gap-3 text-sm">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="py-1 text-[#FAF8F5]/90 hover:text-[#D9822B]"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
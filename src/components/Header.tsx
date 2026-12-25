import { useState } from 'react';
import { STORE_CONFIG } from '../config/store';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
}

export function Header({ cartCount, onOpenCart }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);

  const navLinks = [
    { href: '#catalog', label: 'Каталог' },
    { href: '#story', label: 'Про пасіку' },
    { href: '#faq', label: 'Доставка і питання' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#0E0C0A]/75 backdrop-blur-md text-[#EFEAE2] border-b border-[#EFEAE2]/10">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        <a href="#" className="flex items-center gap-3 group">
          {!logoFailed ? (
            <img
              src="/images/logo-emblem.png"
              alt={STORE_CONFIG.brandName}
              onError={() => setLogoFailed(true)}
              className="w-10 h-10 object-contain shrink-0"
            />
          ) : (
            <span
              aria-hidden="true"
              className="w-9 h-9 rounded-full border border-[#D4882A]/50 flex items-center justify-center text-[#D4882A] text-sm font-semibold shrink-0"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              МС
            </span>
          )}
          <span
            className="font-semibold tracking-wide text-lg sm:text-xl leading-none text-[#EFEAE2] group-hover:text-[#D4882A] transition-colors"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {STORE_CONFIG.brandName}
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8 text-sm text-[#EFEAE2]/75">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#EFEAE2] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-lg bg-[#D4882A] hover:bg-[#BE7620] text-[#141210] font-semibold text-sm transition-colors cursor-pointer"
          >
            <span>Кошик</span>
            <span className="px-1.5 py-0.5 text-xs rounded bg-[#141210] text-[#EFEAE2] font-bold">
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Відкрити меню"
            className="md:hidden p-2 rounded-lg border border-[#EFEAE2]/15 text-[#EFEAE2] hover:border-[#D4882A] transition-colors"
          >
            {mobileMenuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav className="md:hidden border-t border-[#EFEAE2]/10 bg-[#0E0C0A]/95 backdrop-blur-md px-4 py-3 flex flex-col gap-2 text-sm">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 text-[#EFEAE2]/90 hover:text-[#D4882A]"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
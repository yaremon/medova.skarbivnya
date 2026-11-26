import { useState } from 'react';
import { STORE_CONFIG } from '../config/store';

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Чому натуральний мед з часом густішає або кристалізується?',
    answer:
      'Природна кристалізація — ознака живого натурального меду, який не піддавали жорсткому термічному розпуску. У крем-меді цей процес уже контрольовано пройшов, тому він залишається м’яким і зручним для намазування.',
  },
  {
    question: 'Які об’єми баночок і подарункових наборів доступні?',
    answer:
      'Для класичного меду пропонуємо формати від 100 мл до 1 л, для крем-меду та меду з горіхами — баночки 100–300 мл, а також подарункові бокси з кількома смаками.',
  },
  {
    question: 'Як відбувається доставка по Львову та в інші міста України?',
    answer:
      'У Львові можлива особиста передача або домовленість про самовивіз, а по Україні — відправлення Новою Поштою з надійним захистом скляної тари.',
  },
  {
    question: 'Чи працює зараз онлайн-оплата на сайті?',
    answer: STORE_CONFIG.isLiveMode
      ? 'Онлайн-оплата та переказ на рахунок увімкнені.'
      : 'Зараз сайт працює у локальному режимі без підключеного еквайрингу та без оформлення ФОП — замовлення в кошику формуються для перевірки сценаріїв, а реальну оплату можна підключити пізніше без переписування вітрини.',
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="faq" className="max-w-4xl mx-auto px-4 py-14 md:py-20">
      <div className="mb-8">
        <p className="text-xs uppercase tracking-widest text-[#D9822B] font-semibold mb-2">
          Часті запитання
        </p>
        <h2
          className="text-2xl sm:text-3xl font-bold text-[#1D1D1D]"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Головне перед замовленням
        </h2>
      </div>

      <div className="space-y-3">
        {FAQ_ITEMS.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={item.question}
              className="rounded-xl border border-[#E5E0D8] bg-white overflow-hidden"
            >
              <button
                type="button"
                onClick={() => toggleItem(idx)}
                aria-expanded={isOpen}
                className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-[#FAF8F5]/70 transition-colors cursor-pointer"
              >
                <span className="font-semibold text-sm sm:text-base text-[#1D1D1D]">
                  {item.question}
                </span>
                <span className="text-lg font-mono text-[#D9822B] shrink-0">
                  {isOpen ? '−' : '+'}
                </span>
              </button>

              {isOpen && (
                <div className="px-5 pb-4 pt-1 text-sm text-[#5A5550] leading-relaxed border-t border-[#E5E0D8]/60">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
import { useState } from 'react';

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
      'Класичний мед фасуємо у 100 мл, 300 мл, 500 мл та 1 л. Крем-мед доступний у 100 мл, 300 мл і 500 мл, а мед із смаженими горіхами — у 100 мл, 200 мл та 300 мл. Також збираємо подарункові бокси.',
  },
  {
    question: 'Як відбувається доставка по Львову та в інші міста України?',
    answer:
      'По Львову можливий самовивіз або доставка за домовленістю. В інші міста України відправляємо Новою Поштою, ретельно пакуючи скляні баночки для безпечного транспортування.',
  },
  {
    question: 'Як відбувається оплата замовлення?',
    answer:
      'Після оформлення заявки на сайті ми зв’язуємося з вами для підтвердження наявності та деталей доставки й надсилаємо реквізити для оплати.',
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="faq"
      className="bg-[#141210] border-t border-[#2E2924] py-14 md:py-20"
    >
      <div className="max-w-4xl mx-auto px-4">
        <div className="mb-8">
          <p className="text-sm text-[#D4882A] font-medium mb-2">
            Часті запитання
          </p>
          <h2
            className="text-3xl sm:text-4xl font-semibold text-[#EFEAE2]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Головне перед замовленням
          </h2>
        </div>

        <div className="space-y-3">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={item.question}
                className="rounded-xl border border-[#2E2924] bg-[#1E1B18] overflow-hidden transition-colors hover:border-[#D4882A]/40"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggleItem(index)}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-[#25211D] transition-colors cursor-pointer"
                >
                  <span className="font-medium text-sm sm:text-base text-[#EFEAE2]">
                    {item.question}
                  </span>
                  <span className="text-xl leading-none text-[#D4882A] shrink-0">
                    {isOpen ? '−' : '+'}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-2 text-sm text-[#A89F94] leading-relaxed border-t border-[#2E2924]">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
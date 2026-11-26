export function TrustStory() {
  const pillars = [
    {
      step: '01',
      title: '15 власних вуликів у Львівській області',
      description:
        'Працюємо як сімейна пасіка без перекупів чужого меду. Бачимо, де стоять вулики, яка медоносна база навколо та в якому стані кожна сім’я.',
    },
    {
      step: '02',
      title: 'Холодне вимішування крем-меду та цілі горіхи',
      description:
        'Крем-мед отримуємо механічним вимішуванням без підігріву, щоб зберегти природні ферменти та ніжну текстуру. Для меду з горіхами підсушуємо кеш’ю, фундук і мигдаль.',
    },
    {
      step: '03',
      title: 'Чесні статуси замість «вічної наявності»',
      description:
        'Якщо партія закінчилася або ще визріває чи кремується — ви бачите це прямо в картці. Не продаємо повітря і не обіцяємо неможливих термінів.',
    },
    {
      step: '04',
      title: 'Скло, чорна матова кришка та акуратне пакування',
      description:
        'Фасуємо у зручні формати від 100 мл до 1 л та збираємо подарункові бокси, які не соромно подарувати близьким або колегам.',
    },
  ];

  return (
    <section
      id="story"
      className="bg-[#1D1D1D] text-[#FAF8F5] border-t border-b border-[#333333]"
    >
      <div className="max-w-6xl mx-auto px-4 py-14 md:py-20">
        <div className="max-w-2xl mb-10">
          <p className="text-xs uppercase tracking-widest text-[#D9822B] font-semibold mb-2">
            Про пасіку та процес
          </p>
          <h2
            className="text-2xl sm:text-3xl font-bold leading-snug"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Жива пасіка на 15 вуликів — без конвеєра та прихованих нюансів
          </h2>
          <p className="text-sm sm:text-base text-[#FAF8F5]/75 mt-3 leading-relaxed">
            «Медова Скарбівня» — це поєднання практичного догляду за бджолами, уважного
            фасування та простого підходу: чистий продукт, зрозумілий склад і чесна комунікація.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {pillars.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-[#333333] bg-[#242321] p-6 space-y-3"
            >
              <div className="text-xs font-mono tracking-widest text-[#D9822B]">
                КРОК {item.step}
              </div>
              <h3 className="text-lg font-semibold text-[#FAF8F5]">
                {item.title}
              </h3>
              <p className="text-sm text-[#FAF8F5]/75 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
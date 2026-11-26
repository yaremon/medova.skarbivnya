export function Hero() {
  return (
    <section className="bg-[#1D1D1D] text-[#FAF8F5] border-b border-[#333333]">
      <div className="max-w-6xl mx-auto px-4 py-14 md:py-20 grid md:grid-cols-12 gap-10 items-center">
        {/* Ліва текстова колонка */}
        <div className="md:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#D9822B]/40 bg-[#D9822B]/10 text-[#D9822B] text-xs font-medium tracking-wide">
            <span>Сімейна пасіка на 15 вуликів · Врожай 2026</span>
          </div>

          <h1
            className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight tracking-tight text-[#FAF8F5]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Крафтовий мед із Львівщини — без домішок, нагріву та посередників
          </h1>

          <p className="text-[#FAF8F5]/75 text-base sm:text-lg max-w-xl leading-relaxed">
            Відкачуємо невеликими партіями з власних вуликів: ароматне різнотрав’я,
            ніжний крем-мед холодного вимішування, добірні горіхи в меду та подарункові бокси
            у склі з чорними матовими кришками.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#catalog"
              className="px-6 py-3.5 rounded-lg bg-[#D9822B] hover:bg-[#C06E1E] text-[#1D1D1D] font-semibold text-sm sm:text-base transition-colors"
            >
              Обрати мед у каталозі
            </a>
            <a
              href="#story"
              className="px-6 py-3.5 rounded-lg border border-[#FAF8F5]/25 hover:border-[#D9822B] text-[#FAF8F5] text-sm sm:text-base transition-colors"
            >
              Як працює наша пасіка
            </a>
          </div>

          {/* Короткі факти довіри */}
          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#333333] max-w-lg">
            <div>
              <div className="text-xl sm:text-2xl font-bold text-[#D9822B]">15</div>
              <div className="text-xs text-[#FAF8F5]/65 mt-0.5">власних вуликів</div>
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-[#D9822B]">100%</div>
              <div className="text-xs text-[#FAF8F5]/65 mt-0.5">сирий негрітий мед</div>
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-[#D9822B]">Львів</div>
              <div className="text-xs text-[#FAF8F5]/65 mt-0.5">самовивіз та НП</div>
            </div>
          </div>
        </div>

        {/* Права декоративно-інформаційна картка в стилі етикетки */}
        <div className="md:col-span-5">
          <div className="rounded-2xl border border-[#D9822B]/35 bg-[#252422] p-6 sm:p-8 relative overflow-hidden">
            <div className="border border-[#FAF8F5]/15 rounded-xl p-6 space-y-5">
              <div className="flex items-center justify-between text-xs uppercase tracking-widest text-[#D9822B]">
                <span>Етикетка партії</span>
                <span>№ 01 / 2026</span>
              </div>

              <div className="space-y-2">
                <h2
                  className="text-2xl font-semibold text-[#FAF8F5]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Медова Скарбівня
                </h2>
                <p className="text-sm text-[#FAF8F5]/70 leading-relaxed">
                  Кожна баночка фасується вручну. Чесні статуси наявності: якщо партія
                  закінчилася або саме кремується — ви бачите точну дату наступної відправки.
                </p>
              </div>

              <ul className="space-y-2.5 text-xs sm:text-sm text-[#FAF8F5]/85 border-t border-[#FAF8F5]/10 pt-4">
                <li className="flex items-center justify-between">
                  <span className="text-[#FAF8F5]/60">Фасування</span>
                  <span>100 мл · 200 мл · 250 мл · 500 мл · 1 л</span>
                </li>
                <li className="flex items-center justify-between">
                  <span className="text-[#FAF8F5]/60">Тара</span>
                  <span>Скло, чорна матова кришка</span>
                </li>
                <li className="flex items-center justify-between">
                  <span className="text-[#FAF8F5]/60">Локація</span>
                  <span>Львівська область</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
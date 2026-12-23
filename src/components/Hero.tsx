import { useState } from 'react';

export function Hero() {
  const [heroImageFailed, setHeroImageFailed] = useState(false);

  return (
    <section className="bg-[#141210] text-[#EFEAE2] border-b border-[#2E2924]">
      <div className="max-w-6xl mx-auto px-4 py-10 md:py-16 grid md:grid-cols-12 gap-8 md:gap-12 items-center">
        {/* Ліва колонка: короткий заголовок і головна дія */}
        <div className="md:col-span-7 space-y-5">
          <p className="text-sm text-[#D4882A] font-medium">
            Сімейна пасіка на 15 вуликів, Львівщина
          </p>

          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.08] tracking-tight text-[#EFEAE2]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Крафтовий мед без нагріву та посередників
          </h1>

          <p className="text-[#A89F94] text-base sm:text-lg max-w-lg leading-relaxed">
            Відкачуємо невеликими партіями з власної пасіки: різнотрав’я, крем-мед
            холодного вимішування, смажені горіхи в меду та подарункові набори.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#catalog"
              className="px-6 py-3.5 rounded-lg bg-[#D4882A] hover:bg-[#BE7620] text-[#141210] font-semibold text-sm sm:text-base transition-colors"
            >
              Обрати мед
            </a>
            <a
              href="#story"
              className="px-5 py-3.5 rounded-lg border border-[#2E2924] hover:border-[#D4882A] text-[#EFEAE2] text-sm sm:text-base transition-colors"
            >
              Про пасіку
            </a>
          </div>
        </div>

        {/* Права колонка: місце під головне фото (/public/images/hero-honey.webp) */}
        <div className="md:col-span-5">
          <div className="aspect-[4/5] sm:aspect-[4/3] md:aspect-[4/5] w-full rounded-xl overflow-hidden border border-[#2E2924] bg-[#1E1B18] flex items-center justify-center">
            {!heroImageFailed ? (
              <img
                src="/images/hero-honey.webp"
                alt="Медова Скарбівня — крафтовий мед у склі з чорними матовими кришками"
                onError={() => setHeroImageFailed(true)}
                className="w-full h-full object-cover object-center"
              />
            ) : (
              <div className="p-8 text-center space-y-2">
                <p
                  className="text-2xl text-[#EFEAE2]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Медова Скарбівня
                </p>
                <p className="text-xs text-[#A89F94]">
                  Додай фото: public/images/hero-honey.webp
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
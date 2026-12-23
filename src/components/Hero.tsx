import { useState } from 'react';

export function Hero() {
  const [heroImageFailed, setHeroImageFailed] = useState(false);

  return (
    <section className="relative overflow-hidden bg-[#0E0C0A] text-[#EFEAE2]">
      {/* Фонове фото справа, яке градієнтом розчиняється у темний фон */}
      {!heroImageFailed && (
        <div className="absolute inset-0 pointer-events-none">
          <img
            src="/images/hero-honey.webp"
            alt=""
            aria-hidden="true"
            onError={() => setHeroImageFailed(true)}
            className="w-full h-full object-cover object-right opacity-85"
          />
          {/* Градієнт зліва направо (щоб текст ідеально читався, а фото йшло в пустоту) */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0E0C0A] via-[#0E0C0A]/80 to-transparent" />
          {/* М’який градієнт зверху і знизу */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0E0C0A] via-transparent to-[#0E0C0A]/40" />
        </div>
      )}

      {/* Легке тепле світіння справа, поки немає файлу hero-honey.webp */}
      {heroImageFailed && (
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_80%_45%,rgba(212,136,42,0.16),transparent_55%)]"
        />
      )}

      <div className="relative z-10 max-w-6xl mx-auto px-4 py-16 md:py-24">
        <div className="max-w-xl space-y-5">
          <p className="text-sm text-[#D4882A] font-medium">
            Сімейна пасіка на 15 вуликів, Львівщина
          </p>

          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.08] tracking-tight text-[#EFEAE2]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Крафтовий мед без нагріву та посередників
          </h1>

          <p className="text-[#C7BEB3] text-base sm:text-lg leading-relaxed">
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
              className="px-5 py-3.5 rounded-lg border border-[#EFEAE2]/20 hover:border-[#D4882A] text-[#EFEAE2] text-sm sm:text-base transition-colors bg-[#0E0C0A]/40 backdrop-blur-xs"
            >
              Про пасіку
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
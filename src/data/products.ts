import type { Product } from '../types/product';

export const PRODUCTS: Product[] = [
  // ================= КЛАСИЧНИЙ МЕД =================
  {
    id: 'prod-wildflower',
    slug: 'med-riznotravya',
    name: 'Мед різнотрав’я',
    category: 'classic',
    shortDescription:
      'Насичений ароматний мед із лугових та польових квітів Львівщини. Має глибокий бурштиновий колір і м’яку природну кристалізацію.',
    tastingNotes: ['Польові квіти', 'Теплий карамельний післясмак', 'Помірна солодкість'],
    ingredients: '100% натуральний квітковий мед (різнотрав’я) врожаю пасіки на 15 вуликів.',
    harvestYear: 2026,
    imageUrl: '/images/wildflower-honey.webp',
    badge: 'Класика пасіки',
    variants: [
      {
        id: 'wf-100',
        volumeLabel: '100 мл (≈ 140 г)',
        weightGrams: 140,
        priceUah: 85,
        stockStatus: 'in_stock',
      },
      {
        id: 'wf-300',
        volumeLabel: '300 мл (≈ 420 г)',
        weightGrams: 420,
        priceUah: 200,
        stockStatus: 'in_stock',
      },
      {
        id: 'wf-500',
        volumeLabel: '500 мл (≈ 700 г)',
        weightGrams: 700,
        priceUah: 310,
        stockStatus: 'in_stock',
      },
      {
        id: 'wf-1000',
        volumeLabel: '1 л (≈ 1.4 кг)',
        weightGrams: 1400,
        priceUah: 580,
        stockStatus: 'in_stock',
      },
    ],
  },
  {
    id: 'prod-rapeseed',
    slug: 'med-ripakoviy',
    name: 'Мед із ріпаку',
    category: 'classic',
    shortDescription:
      'Світлий, делікатний весняний мед із дрібнокристалічною структурою. Має ніжний смак без різкої нудотності та легкий квітковий аромат.',
    tastingNotes: ['Ніжна солодкість', 'Дрібна кристалізація', 'Легкий весняний аромат'],
    ingredients: '100% натуральний ріпаковий мед власної пасіки.',
    harvestYear: 2026,
    imageUrl: '/images/rapeseed-honey.webp',
    variants: [
      {
        id: 'rp-100',
        volumeLabel: '100 мл (≈ 140 г)',
        weightGrams: 140,
        priceUah: 85,
        stockStatus: 'in_stock',
      },
      {
        id: 'rp-300',
        volumeLabel: '300 мл (≈ 420 г)',
        weightGrams: 420,
        priceUah: 200,
        stockStatus: 'in_stock',
      },
      {
        id: 'rp-500',
        volumeLabel: '500 мл (≈ 700 г)',
        weightGrams: 700,
        priceUah: 310,
        stockStatus: 'in_stock',
      },
      {
        id: 'rp-1000',
        volumeLabel: '1 л (≈ 1.4 кг)',
        weightGrams: 1400,
        priceUah: 580,
        stockStatus: 'in_stock',
      },
    ],
  },

  // ================= КРЕМ-МЕД =================
  {
    id: 'prod-rapeseed-creamed',
    slug: 'krem-med-ripakoviy',
    name: 'Крем-мед із ріпаку',
    category: 'creamed',
    shortDescription:
      'Ніжна, шовковиста текстура без жодного кристалика, отримана шляхом тривалого холодного вимішування. Не тече з тосту і тане в роті.',
    tastingNotes: ['Вершкова ніжність', 'Легка квіткова свіжість', 'Делікатна солодкість'],
    ingredients: '100% збитий ріпаковий мед без домішок та термічної обробки.',
    harvestYear: 2026,
    imageUrl: '/images/creamed-honey.webp',
    badge: 'Хіт продажів',
    variants: [
      {
        id: 'cr-100',
        volumeLabel: '100 мл (≈ 135 г)',
        weightGrams: 135,
        priceUah: 95,
        stockStatus: 'in_stock',
      },
      {
        id: 'cr-300',
        volumeLabel: '300 мл (≈ 400 г)',
        weightGrams: 400,
        priceUah: 230,
        stockStatus: 'in_stock',
      },
      {
        id: 'cr-500',
        volumeLabel: '500 мл (≈ 675 г)',
        weightGrams: 675,
        priceUah: 360,
        stockStatus: 'in_stock',
      },
    ],
  },
  {
    id: 'prod-wildflower-creamed',
    slug: 'krem-med-riznotravya',
    name: 'Крем-мед із різнотрав’я',
    category: 'creamed',
    shortDescription:
      'Ароматний літній мед різнотрав’я у форматі ніжного крему. Зберігає насичений квітковий смак, але має м’яку пастоподібну консистенцію.',
    tastingNotes: ['Насичений квітковий аромат', 'Шовковиста текстура', 'Карамельні ноти'],
    ingredients: '100% збитий мед різнотрав’я без домішок та нагрівання.',
    harvestYear: 2026,
    imageUrl: '/images/creamed-wildflower.webp',
    variants: [
      {
        id: 'cwf-100',
        volumeLabel: '100 мл (≈ 135 г)',
        weightGrams: 135,
        priceUah: 95,
        stockStatus: 'in_stock',
      },
      {
        id: 'cwf-300',
        volumeLabel: '300 мл (≈ 400 г)',
        weightGrams: 400,
        priceUah: 230,
        stockStatus: 'in_stock',
      },
      {
        id: 'cwf-500',
        volumeLabel: '500 мл (≈ 675 г)',
        weightGrams: 675,
        priceUah: 360,
        stockStatus: 'in_stock',
      },
    ],
  },

  // ================= МЕД ІЗ ГОРІХАМИ =================
  {
    id: 'prod-nuts-assorted',
    slug: 'med-z-smazhenimi-gorikhami',
    name: 'Мед із смаженими горіхами',
    category: 'nuts',
    shortDescription:
      'Добірні ядра кеш’ю, фундука та мигдалю, делікатно обсмажені до хрускоту та залиті свіжим медом різнотрав’я.',
    tastingNotes: ['Хрусткий фундук і мигдаль', 'Вершковий кеш’ю', 'Баланс горіхової гірчинки та меду'],
    ingredients: 'Мед натуральний квітковий (65%), обсмажений кеш’ю, фундук, мигдаль (35%).',
    harvestYear: 2026,
    imageUrl: '/images/honey-nuts.webp',
    variants: [
      {
        id: 'nuts-100',
        volumeLabel: '100 мл (≈ 130 г)',
        weightGrams: 130,
        priceUah: 120,
        stockStatus: 'in_stock',
      },
      {
        id: 'nuts-200',
        volumeLabel: '200 мл (≈ 260 г)',
        weightGrams: 260,
        priceUah: 220,
        stockStatus: 'in_stock',
      },
      {
        id: 'nuts-300',
        volumeLabel: '300 мл (≈ 390 г)',
        weightGrams: 390,
        priceUah: 310,
        stockStatus: 'out_of_stock',
      },
    ],
  },

  // ================= ПОДАРУНКОВІ БОКСИ =================
  {
    id: 'prod-gift-box',
    slug: 'podarunkoviy-nabir-skarbnivnya',
    name: 'Подарунковий бокс «Три смаки»',
    category: 'gift_box',
    shortDescription:
      'Крафтова коробка з темного картону з тисненням. Усередині — три баночки по 100 мл із чорними матовими кришками та гравійованими етикетками.',
    tastingNotes: ['Різнотрав’я 100 мл', 'Крем-мед 100 мл', 'Мед із горіхами 100 мл'],
    ingredients: 'Три скляні баночки по 100 мл (різнотрав’я, крем-мед, горіхове асорті), подарункове пакування.',
    harvestYear: 2026,
    imageUrl: '/images/gift-box.webp',
    badge: 'Готовий подарунок',
    variants: [
      {
        id: 'box-3x100',
        volumeLabel: 'Бокс 3 × 100 мл',
        weightGrams: 550,
        priceUah: 340,
        stockStatus: 'in_stock',
      },
      {
        id: 'box-3x200',
        volumeLabel: 'Бокс 3 × 200 мл',
        weightGrams: 950,
        priceUah: 590,
        stockStatus: 'preorder',
        preorderNote: 'Збираємо під замовлення за 1–2 дні',
      },
    ],
  },
];
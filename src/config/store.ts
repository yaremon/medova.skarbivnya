export interface StoreConfig {
  brandName: string;
  location: string;
  /**
   * - false — локальний режим (замовлення зберігаються в браузері / імітація відправки, без онлайн-еквайрингу).
   * - true — продакшн-режим (реальна база даних, Telegram-сповіщення та прийом оплат).
   */
  isLiveMode: boolean;
  paymentMethods: {
    onlineAcquiring: boolean; // Plata by Mono / WayForPay (вмикається після реєстрації ФОП)
    ibanTransfer: boolean;    // Прямий переказ на рахунок IBAN
    cashOnDelivery: boolean;  // Післяплата Нова Пошта (опціонально)
  };
  ibanDetails: {
    recipient: string;
    iban: string;
    edrpou: string;
    bankName: string;
  };
  contactPhone: string;
  instagramHandle: string;
}

export const STORE_CONFIG: StoreConfig = {
  brandName: 'Медова Скарбівня',
  location: 'Львів та Львівська область',
  isLiveMode: true,
  paymentMethods: {
    onlineAcquiring: false,
    ibanTransfer: false,
    cashOnDelivery: false,
  },
  ibanDetails: {
    recipient: 'ФОП Могиляк Ярема Іванович (демо)',
    iban: 'UA000000000000000000000000000',
    edrpou: '0000000000',
    bankName: 'АТ «Універсал Банк» (Monobank)',
  },
  contactPhone: '+380 (00) 000-00-00',
  instagramHandle: '@medova_skarbivnya',
};
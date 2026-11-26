import { STORE_CONFIG } from '../config/store';
import type { CartItem } from '../context/CartContext';

export type DeliveryMethod = 'lviv_pickup' | 'nova_poshta';

export type PaymentChoice = 'local_preview' | 'iban_transfer' | 'online_acquiring';

export interface CreateOrderPayload {
  customerName: string;
  phone: string;
  deliveryMethod: DeliveryMethod;
  deliveryDetails: string;
  comment: string;
  paymentChoice: PaymentChoice;
  honeypot?: string; // антиспам-поле (для людей невидиме, має бути порожнім)
  items: CartItem[];
  totalPriceUah: number;
}

export interface CreatedOrderResult {
  id: string;
  createdAt: string;
  customerName: string;
  phone: string;
  deliveryMethod: DeliveryMethod;
  deliveryDetails: string;
  comment: string;
  paymentChoice: PaymentChoice;
  totalPriceUah: number;
  mode: 'local_preview' | 'live_api';
  paymentRedirectUrl?: string; // сюди бекенд поверне посилання на Plata by Mono / WayForPay
  items: {
    productName: string;
    volumeLabel: string;
    quantity: number;
    unitPriceUah: number;
  }[];
}

const LOCAL_ORDERS_KEY = 'medova_skarbnivnya_local_orders_v1';

export async function submitOrder(
  payload: CreateOrderPayload
): Promise<CreatedOrderResult> {
  // 1. Базовий антиспам: якщо бот заповнив приховане поле — імітуємо паузу без запису
  if (payload.honeypot && payload.honeypot.trim().length > 0) {
    await new Promise((resolve) => setTimeout(resolve, 400));
    throw new Error('Запит відхилено перевіркою безпеки.');
  }

  // 2. Локальний режим (поки немає ФОП і публічного хостингу)
  if (!STORE_CONFIG.isLiveMode) {
    // Коротка імітація мережевої затримки, щоб перевірити стан завантаження (spinner)
    await new Promise((resolve) => setTimeout(resolve, 450));

    const order: CreatedOrderResult = {
      id: `LOCAL-${Date.now().toString().slice(-6)}`,
      createdAt: new Date().toLocaleString('uk-UA'),
      customerName: payload.customerName,
      phone: payload.phone,
      deliveryMethod: payload.deliveryMethod,
      deliveryDetails: payload.deliveryDetails,
      comment: payload.comment,
      paymentChoice: 'local_preview',
      totalPriceUah: payload.totalPriceUah,
      mode: 'local_preview',
      items: payload.items.map((i) => ({
        productName: i.productName,
        volumeLabel: i.volumeLabel,
        quantity: i.quantity,
        unitPriceUah: i.unitPriceUah,
      })),
    };

    try {
      const existingRaw = window.localStorage.getItem(LOCAL_ORDERS_KEY);
      const existing: CreatedOrderResult[] = existingRaw ? JSON.parse(existingRaw) : [];
      window.localStorage.setItem(
        LOCAL_ORDERS_KEY,
        JSON.stringify([order, ...existing])
      );
    } catch {
      // Ігноруємо обмеження localStorage
    }

    return order;
  }

  // 3. Продакшн-режим (увімкнеться після зміни isLiveMode: true та підключення API)
  const response = await fetch('/api/orders', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => null);
    throw new Error(
      errorData?.message ||
        'Не вдалося оформити замовлення. Спробуйте ще раз або напишіть нам в Instagram.'
    );
  }

  return (await response.json()) as CreatedOrderResult;
}
export type ProductCategory = 'classic' | 'creamed' | 'nuts' | 'gift_box';

export type StockStatus = 'in_stock' | 'preorder' | 'out_of_stock';

export interface ProductVariant {
  id: string;
  volumeLabel: string; // напр., "100 мл", "250 мл", "1 л", "Набір 3×100 мл"
  weightGrams: number; // орієнтовна вага нетто для розрахунків доставки
  priceUah: number;
  stockStatus: StockStatus;
  preorderNote?: string; // напр., "Очікуємо відкачку у червні"
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  shortDescription: string;
  tastingNotes: string[];
  ingredients: string;
  harvestYear: number;
  imageUrl: string;
  badge?: string; // напр., "Хіт сезону", "Лімітована партія"
  variants: ProductVariant[];
}
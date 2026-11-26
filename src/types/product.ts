export type ProductCategory = 'classic' | 'creamed' | 'nuts' | 'gift_box';

export type StockStatus = 'in_stock' | 'preorder' | 'out_of_stock';

export interface ProductVariant {
  id: string;
  volumeLabel: string;
  weightGrams: number;
  priceUah: number;
  stockStatus: StockStatus;
  preorderNote?: string;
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
  badge?: string;
  variants: ProductVariant[];
}
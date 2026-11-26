import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { Product, ProductVariant } from '../types/product';

export interface CartItem {
  key: string; // унікальний ключ: `${productId}__${variantId}`
  productId: string;
  productName: string;
  category: Product['category'];
  variantId: string;
  volumeLabel: string;
  weightGrams: number;
  unitPriceUah: number;
  quantity: number;
}

interface CartContextValue {
  items: CartItem[];
  totalCount: number;
  totalPriceUah: number;
  totalWeightGrams: number;
  addItem: (product: Product, variant: ProductVariant) => void;
  updateQuantity: (key: string, quantity: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
}

const STORAGE_KEY = 'medova_skarbnivnya_cart_v1';

const CartContext = createContext<CartContextValue | null>(null);

function loadInitialCart(): CartItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(loadInitialCart);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ігноруємо помилки квоти сховища у приватному режимі
    }
  }, [items]);

  const addItem = useCallback((product: Product, variant: ProductVariant) => {
    if (variant.stockStatus === 'out_of_stock') return;

    const key = `${product.id}__${variant.id}`;
    setItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          productName: product.name,
          category: product.category,
          variantId: variant.id,
          volumeLabel: variant.volumeLabel,
          weightGrams: variant.weightGrams,
          unitPriceUah: variant.priceUah,
          quantity: 1,
        },
      ];
    });
  }, []);

  const updateQuantity = useCallback((key: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((item) => item.key !== key));
      return;
    }
    setItems((prev) =>
      prev.map((item) => (item.key === key ? { ...item, quantity } : item))
    );
  }, []);

  const removeItem = useCallback((key: string) => {
    setItems((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const totalCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const totalPriceUah = useMemo(
    () => items.reduce((sum, item) => sum + item.unitPriceUah * item.quantity, 0),
    [items]
  );

  const totalWeightGrams = useMemo(
    () => items.reduce((sum, item) => sum + item.weightGrams * item.quantity, 0),
    [items]
  );

  const value = useMemo(
    () => ({
      items,
      totalCount,
      totalPriceUah,
      totalWeightGrams,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
    }),
    [
      items,
      totalCount,
      totalPriceUah,
      totalWeightGrams,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart має використовуватися всередині CartProvider');
  }
  return ctx;
}
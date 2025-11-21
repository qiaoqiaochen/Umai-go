
export interface MenuItem {
  id: string;
  name: string;
  price: number;
  description?: string;
  tags?: string[]; // 'vegan', 'glutenFree', 'spicy'
  category?: string;
  image?: string;
}

export interface MenuSectionData {
  signatureBowls: MenuItem[];
  riceDons: MenuItem[];
  drinks: { name: string; items: string[]; price: number }[];
  snacks: { name: string; description: string; pricingNote: string; image?: string }[];
}

export type BowlSize = 'Regular' | 'Large';

export interface BuilderOption {
  id: string;
  name: string;
  priceExtra: number;
  tags?: string[];
}

export interface BuilderState {
  size: BowlSize;
  base: string | null;
  protein: string | null;
  sides: string[];
  dressings: string[];
  crunches: string[];
}

export const BUILDER_STEPS = [
  { id: 1, title: 'Base' },
  { id: 2, title: 'Protein' },
  { id: 3, title: 'Sides' },
  { id: 4, title: 'Dressing' },
  { id: 5, title: 'Crunch' },
];

// CART TYPES
export interface CartItem {
  uniqueId: string;
  id: string; // Original Item ID (e.g., 'sig-og-salmon' or 'custom-bowl')
  name: string;
  price: number;
  quantity: number;
  details: string; // Description or customization summary
  isCustom?: boolean;
  builderState?: BuilderState; // For restoring builder state if we wanted to edit (optional future feature)
}

export interface CartContextType {
  items: CartItem[];
  addToCart: (item: Omit<CartItem, 'uniqueId'>) => void;
  removeFromCart: (uniqueId: string) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (isOpen: boolean) => void;
  cartTotal: number;
  cartCount: number;
}

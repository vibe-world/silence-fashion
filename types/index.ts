export interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  images: {
    main: string;
    hover: string;
    gallery?: string[];
  };
  description: string;
  details?: string;
  category: string;
  collection?: string;
  sizes: string[];
  inStock: boolean;
  label?: string; // "Limited Edition", "Hand-finished", etc.
}

export interface Collection {
  name: string;
  slug: string;
  description: string;
  season: string;
  image: string;
  productIds: string[];
}

export interface CartItem {
  productId: string;
  product: Product;
  size: string;
  quantity: number;
}

export interface CartState {
  items: CartItem[];
  addItem: (product: Product, size: string) => void;
  removeItem: (productId: string, size: string) => void;
  updateQuantity: (productId: string, size: string, quantity: number) => void;
  clearCart: () => void;
  getTotal: () => number;
  getItemCount: () => number;
}

export interface UIState {
  isMobileMenuOpen: boolean;
  isCartDrawerOpen: boolean;
  openMobileMenu: () => void;
  closeMobileMenu: () => void;
  toggleMobileMenu: () => void;
  openCartDrawer: () => void;
  closeCartDrawer: () => void;
  toggleCartDrawer: () => void;
}

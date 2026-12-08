export type MenuCategory =
  | 'Pizza'
  | 'Burgers'
  | 'Coffee'
  | 'Sandwiches'
  | 'Fast Food'
  | 'Shakes'
  | 'Desserts';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  description: string;
  price: number;
  image: string;
  isVeg: boolean;
  isFeatured?: boolean;
  isPopular?: boolean;
  tag?: string;
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
}

export interface OrderDetails {
  orderId: string;
  customerName: string;
  mobileNumber: string;
  tableNumber: string;
  specialInstructions: string;
  items: CartItem[];
  subtotal: number;
  tax: number;
  total: number;
  createdAt: string;
  whatsappUrl: string;
}

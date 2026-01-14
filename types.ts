export interface Product {
  id: string;
  slug: string;
  title: string;
  price: number;
  category: string;
  subcategory: string;
  images: string[];
  colors: string[];
  sizes: string[];
  rating: number;
  ratingCount: number;
  description: string;
  tags: string[];
  inStock: boolean;
  isFeatured: boolean;
  season: string;
}

export interface CartItem {
  productId: string;
  title: string;
  price: number;
  quantity: number;
  selectedSize: string;
  selectedColor: string;
  image: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  image: string;
  description: string;
}

export interface Review {
  id: string;
  productId: string;
  userName: string;
  rating: number;
  title: string;
  comment: string;
  createdAt: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  status: 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
  date: string;
  total: number;
  items: Array<{
    productId: string;
    title: string;
    quantity: number;
    price: number;
  }>;
}

export interface FilterState {
  category: string | null;
  minPrice: number;
  maxPrice: number;
  sort: string;
}
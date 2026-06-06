export type UserRole = "customer" | "admin";
export type ProductStatus = "draft" | "active" | "archived";
export type OrderStatus = "pending_payment" | "paid" | "processing" | "fulfilled" | "canceled" | "refunded";
export type PaymentStatus = "requires_payment_method" | "requires_confirmation" | "succeeded" | "failed" | "refunded";

export interface User {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  role: UserRole;
  phone?: string;
  createdAt: string;
  updatedAt: string;
}

export type PublicUser = Omit<User, "passwordHash">;

export interface ProductCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
  sortOrder: number;
}

export interface Product {
  id: string;
  productCategoryId: string;
  title: string;
  slug: string;
  description: string;
  brand: string;
  price: number;
  compareAtPrice?: number;
  currency: string;
  sku: string;
  inventoryQuantity: number;
  tags: string[];
  featured: boolean;
  status: ProductStatus;
  createdAt: string;
  updatedAt: string;
}

export interface ProductImage {
  id: string;
  productId: string;
  url: string;
  alt: string;
  sortOrder: number;
}

export interface Cart {
  id: string;
  userId: string;
  createdAt: string;
  updatedAt: string;
}

export interface CartItem {
  id: string;
  cartId: string;
  productId: string;
  quantity: number;
  createdAt: string;
  updatedAt: string;
}

export interface Wishlist {
  id: string;
  userId: string;
  productId: string;
  createdAt: string;
}

export interface Address {
  id: string;
  userId: string;
  label: string;
  line1: string;
  line2?: string;
  city: string;
  region?: string;
  postalCode?: string;
  country: string;
  phone?: string;
}

export interface Order {
  id: string;
  userId: string;
  addressId?: string;
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  currency: string;
  status: OrderStatus;
  createdAt: string;
  updatedAt: string;
}

export interface OrderItem {
  id: string;
  orderId: string;
  productId: string;
  title: string;
  sku: string;
  unitPrice: number;
  quantity: number;
  lineTotal: number;
}

export interface Payment {
  id: string;
  userId: string;
  orderId?: string;
  amount: number;
  currency: string;
  status: PaymentStatus;
  provider: string;
  clientSecret: string;
  createdAt: string;
}

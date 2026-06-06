import { randomUUID } from "node:crypto";
import bcrypt from "bcryptjs";
import {
  Address,
  Cart,
  CartItem,
  Order,
  OrderItem,
  Payment,
  Product,
  ProductCategory,
  ProductImage,
  PublicUser,
  User,
  Wishlist
} from "../models/domain";

export const now = () => new Date().toISOString();
export const id = () => randomUUID();

export const db = {
  users: new Map<string, User>(),
  categories: new Map<string, ProductCategory>(),
  products: new Map<string, Product>(),
  productImages: new Map<string, ProductImage>(),
  carts: new Map<string, Cart>(),
  cartItems: new Map<string, CartItem>(),
  wishlists: new Map<string, Wishlist>(),
  orders: new Map<string, Order>(),
  orderItems: new Map<string, OrderItem>(),
  addresses: new Map<string, Address>(),
  payments: new Map<string, Payment>()
};

export const toPublicUser = (user: User): PublicUser => {
  const { passwordHash: _passwordHash, ...publicUser } = user;
  return publicUser;
};

const createSeedUser = async (
  name: string,
  email: string,
  role: User["role"],
  phone?: string
) => {
  const createdAt = now();
  const user: User = {
    id: id(),
    name,
    email,
    role,
    phone,
    passwordHash: await bcrypt.hash("password123", 10),
    createdAt,
    updatedAt: createdAt
  };

  db.users.set(user.id, user);
  return user;
};

const createCategory = (
  idValue: string,
  name: string,
  slug: string,
  description: string,
  sortOrder: number
) => {
  const category: ProductCategory = {
    id: idValue,
    name,
    slug,
    description,
    sortOrder
  };
  db.categories.set(category.id, category);
  return category;
};

const createProduct = (
  input: Omit<Product, "id" | "createdAt" | "updatedAt"> & {
    images: string[];
  }
) => {
  const createdAt = now();
  const product: Product = {
    id: id(),
    productCategoryId: input.productCategoryId,
    title: input.title,
    slug: input.slug,
    description: input.description,
    brand: input.brand,
    price: input.price,
    compareAtPrice: input.compareAtPrice,
    currency: input.currency,
    sku: input.sku,
    inventoryQuantity: input.inventoryQuantity,
    tags: input.tags,
    featured: input.featured,
    status: input.status,
    createdAt,
    updatedAt: createdAt
  };

  db.products.set(product.id, product);
  input.images.forEach((url, index) => {
    const image: ProductImage = {
      id: id(),
      productId: product.id,
      url,
      alt: `${product.title} image ${index + 1}`,
      sortOrder: index + 1
    };
    db.productImages.set(image.id, image);
  });
  return product;
};

export const getOrCreateCart = (userId: string) => {
  const existing = [...db.carts.values()].find((cart) => cart.userId === userId);

  if (existing) {
    return existing;
  }

  const createdAt = now();
  const cart: Cart = {
    id: id(),
    userId,
    createdAt,
    updatedAt: createdAt
  };
  db.carts.set(cart.id, cart);
  return cart;
};

export const enrichProduct = (product: Product) => ({
  ...product,
  category: db.categories.get(product.productCategoryId),
  images: [...db.productImages.values()]
    .filter((image) => image.productId === product.id)
    .sort((a, b) => a.sortOrder - b.sortOrder)
});

export const calculateCartTotals = (cart: Cart) => {
  const items = [...db.cartItems.values()]
    .filter((item) => item.cartId === cart.id)
    .map((cartItem) => {
      const product = db.products.get(cartItem.productId);
      const lineTotal = (product?.price ?? 0) * cartItem.quantity;
      return {
        ...cartItem,
        product: product ? enrichProduct(product) : undefined,
        lineTotal: Math.round(lineTotal * 100) / 100
      };
    });

  const subtotal = Math.round(items.reduce((sum, item) => sum + item.lineTotal, 0) * 100) / 100;
  const shipping = subtotal > 100 || subtotal === 0 ? 0 : 7.95;
  const tax = Math.round(subtotal * 0.0825 * 100) / 100;
  const total = Math.round((subtotal + shipping + tax) * 100) / 100;

  return {
    cart,
    items,
    subtotal,
    shipping,
    tax,
    total,
    currency: items[0]?.product?.currency ?? "USD"
  };
};

export const seedDemoData = async () => {
  if (db.users.size > 0) {
    return;
  }

  await createSeedUser("Store Admin", "admin@shop.test", "admin");
  const customer = await createSeedUser(
    "Mia Carter",
    "customer@shop.test",
    "customer",
    "+1 555 0148"
  );

  createCategory("fashion", "Fashion", "fashion", "Elevated everyday apparel and accessories.", 1);
  createCategory("beauty", "Beauty", "beauty", "Skincare, fragrance, and clean beauty essentials.", 2);
  createCategory("electronics", "Electronics", "electronics", "Smart devices, audio, and useful tech.", 3);
  createCategory("home", "Home", "home", "Decor, kitchen, and grocery-inspired essentials.", 4);

  const jacket = createProduct({
    productCategoryId: "fashion",
    title: "Tailored Travel Jacket",
    slug: "tailored-travel-jacket",
    description: "A structured lightweight jacket with hidden pockets, stretch lining, and weather-ready finish.",
    brand: "Northline Studio",
    price: 148,
    compareAtPrice: 188,
    currency: "USD",
    sku: "FASH-JKT-001",
    inventoryQuantity: 42,
    tags: ["outerwear", "travel", "featured"],
    featured: true,
    status: "active",
    images: [
      "https://example.com/travel-jacket-1.jpg",
      "https://example.com/travel-jacket-2.jpg"
    ]
  });
  createProduct({
    productCategoryId: "beauty",
    title: "Glow Serum Duo",
    slug: "glow-serum-duo",
    description: "Vitamin C and hydration serum bundle for a polished morning skincare routine.",
    brand: "Luma Beauty",
    price: 64,
    compareAtPrice: 82,
    currency: "USD",
    sku: "BEAU-SER-002",
    inventoryQuantity: 120,
    tags: ["skincare", "bundle", "beauty"],
    featured: true,
    status: "active",
    images: [
      "https://example.com/glow-serum-1.jpg",
      "https://example.com/glow-serum-2.jpg"
    ]
  });
  createProduct({
    productCategoryId: "electronics",
    title: "Studio Noise-Canceling Earbuds",
    slug: "studio-noise-canceling-earbuds",
    description: "Compact earbuds with adaptive noise cancellation, low-latency mode, and all-day case power.",
    brand: "PulseLab",
    price: 129,
    currency: "USD",
    sku: "ELEC-EAR-003",
    inventoryQuantity: 75,
    tags: ["audio", "electronics", "wireless"],
    featured: true,
    status: "active",
    images: [
      "https://example.com/earbuds-1.jpg",
      "https://example.com/earbuds-2.jpg"
    ]
  });
  createProduct({
    productCategoryId: "home",
    title: "Ceramic Pour-Over Kit",
    slug: "ceramic-pour-over-kit",
    description: "A complete pour-over setup with ceramic dripper, filters, carafe, and measuring scoop.",
    brand: "Hearth Goods",
    price: 56,
    currency: "USD",
    sku: "HOME-COF-004",
    inventoryQuantity: 58,
    tags: ["coffee", "kitchen", "home"],
    featured: false,
    status: "active",
    images: [
      "https://example.com/pourover-1.jpg",
      "https://example.com/pourover-2.jpg"
    ]
  });
  createProduct({
    productCategoryId: "fashion",
    title: "Everyday Leather Tote",
    slug: "everyday-leather-tote",
    description: "Soft structured tote with laptop sleeve, zip closure, and premium full-grain leather.",
    brand: "Northline Studio",
    price: 212,
    currency: "USD",
    sku: "FASH-BAG-005",
    inventoryQuantity: 31,
    tags: ["bag", "work", "leather"],
    featured: false,
    status: "active",
    images: [
      "https://example.com/leather-tote-1.jpg",
      "https://example.com/leather-tote-2.jpg"
    ]
  });

  const address: Address = {
    id: id(),
    userId: customer.id,
    label: "Home",
    line1: "410 Commerce Street",
    city: "Austin",
    region: "TX",
    postalCode: "78701",
    country: "United States",
    phone: "+1 555 0148"
  };
  db.addresses.set(address.id, address);

  const cart = getOrCreateCart(customer.id);
  const cartItem: CartItem = {
    id: id(),
    cartId: cart.id,
    productId: jacket.id,
    quantity: 1,
    createdAt: now(),
    updatedAt: now()
  };
  db.cartItems.set(cartItem.id, cartItem);

  const wishlist: Wishlist = {
    id: id(),
    userId: customer.id,
    productId: jacket.id,
    createdAt: now()
  };
  db.wishlists.set(wishlist.id, wishlist);
};

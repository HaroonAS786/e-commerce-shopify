import { calculateCartTotals, db, getOrCreateCart, id, now } from "../data/store";
import { CartItem, User } from "../models/domain";
import { badRequest, notFound } from "../utils/httpError";

export const addCartItem = (
  user: User,
  input: {
    productId: string;
    quantity?: number;
  }
) => {
  const product = db.products.get(input.productId);

  if (!product || product.status !== "active") {
    throw notFound("Product not found");
  }

  const quantity = input.quantity ?? 1;
  if (product.inventoryQuantity < quantity) {
    throw badRequest("Not enough inventory for this product");
  }

  const cart = getOrCreateCart(user.id);
  const existing = [...db.cartItems.values()].find(
    (cartItem) => cartItem.cartId === cart.id && cartItem.productId === product.id
  );

  if (existing) {
    if (product.inventoryQuantity < existing.quantity + quantity) {
      throw badRequest("Not enough inventory for this product");
    }
    existing.quantity += quantity;
    existing.updatedAt = now();
    db.cartItems.set(existing.id, existing);
    cart.updatedAt = now();
    db.carts.set(cart.id, cart);
    return calculateCartTotals(cart);
  }

  const cartItem: CartItem = {
    id: id(),
    cartId: cart.id,
    productId: product.id,
    quantity,
    createdAt: now(),
    updatedAt: now()
  };

  db.cartItems.set(cartItem.id, cartItem);
  cart.updatedAt = now();
  db.carts.set(cart.id, cart);
  return calculateCartTotals(cart);
};

export const getCart = (user: User) => calculateCartTotals(getOrCreateCart(user.id));

export const removeCartItem = (user: User, cartItemId: string) => {
  const cart = getOrCreateCart(user.id);
  const item = db.cartItems.get(cartItemId);

  if (!item || item.cartId !== cart.id) {
    throw notFound("Cart item not found");
  }

  db.cartItems.delete(item.id);
  cart.updatedAt = now();
  db.carts.set(cart.id, cart);
  return calculateCartTotals(cart);
};

import { calculateCartTotals, db, getOrCreateCart, id, now } from "../data/store";
import { Order, OrderItem, User } from "../models/domain";
import { badRequest, forbidden, notFound } from "../utils/httpError";

export const enrichOrder = (order: Order) => ({
  ...order,
  address: order.addressId ? db.addresses.get(order.addressId) : undefined,
  items: [...db.orderItems.values()].filter((item) => item.orderId === order.id),
  payment: [...db.payments.values()].find((payment) => payment.orderId === order.id)
});

export const createOrder = (
  user: User,
  input: {
    addressId?: string;
  }
) => {
  const cart = getOrCreateCart(user.id);
  const totals = calculateCartTotals(cart);

  if (totals.items.length === 0) {
    throw badRequest("Cart is empty");
  }

  const addressId =
    input.addressId ??
    [...db.addresses.values()].find((address) => address.userId === user.id)?.id;

  if (!addressId) {
    throw badRequest("Shipping address is required");
  }

  const createdAt = now();
  const order: Order = {
    id: id(),
    userId: user.id,
    addressId,
    subtotal: totals.subtotal,
    shipping: totals.shipping,
    tax: totals.tax,
    total: totals.total,
    currency: totals.currency,
    status: "pending_payment",
    createdAt,
    updatedAt: createdAt
  };
  db.orders.set(order.id, order);

  totals.items.forEach((item) => {
    const product = db.products.get(item.productId);
    if (!product) {
      return;
    }

    const orderItem: OrderItem = {
      id: id(),
      orderId: order.id,
      productId: product.id,
      title: product.title,
      sku: product.sku,
      unitPrice: product.price,
      quantity: item.quantity,
      lineTotal: item.lineTotal
    };
    db.orderItems.set(orderItem.id, orderItem);
    product.inventoryQuantity = Math.max(0, product.inventoryQuantity - item.quantity);
    product.updatedAt = now();
    db.products.set(product.id, product);
  });

  [...db.cartItems.values()]
    .filter((cartItem) => cartItem.cartId === cart.id)
    .forEach((cartItem) => db.cartItems.delete(cartItem.id));
  cart.updatedAt = now();
  db.carts.set(cart.id, cart);

  return enrichOrder(order);
};

export const listMyOrders = (user: User) =>
  [...db.orders.values()]
    .filter((order) => user.role === "admin" || order.userId === user.id)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .map(enrichOrder);

export const getOrder = (user: User, orderId: string) => {
  const order = db.orders.get(orderId);

  if (!order) {
    throw notFound("Order not found");
  }

  if (user.role !== "admin" && order.userId !== user.id) {
    throw forbidden();
  }

  return enrichOrder(order);
};

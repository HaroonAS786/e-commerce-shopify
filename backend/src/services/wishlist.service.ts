import { db, enrichProduct, id, now } from "../data/store";
import { User, Wishlist } from "../models/domain";
import { notFound } from "../utils/httpError";

export const addWishlistItem = (user: User, productId: string) => {
  const product = db.products.get(productId);

  if (!product || product.status !== "active") {
    throw notFound("Product not found");
  }

  const existing = [...db.wishlists.values()].find(
    (wishlist) => wishlist.userId === user.id && wishlist.productId === productId
  );

  if (existing) {
    return {
      wishlisted: true,
      ...existing
    };
  }

  const wishlist: Wishlist = {
    id: id(),
    userId: user.id,
    productId,
    createdAt: now()
  };
  db.wishlists.set(wishlist.id, wishlist);

  return {
    wishlisted: true,
    ...wishlist
  };
};

export const listWishlist = (user: User) =>
  [...db.wishlists.values()]
    .filter((wishlist) => wishlist.userId === user.id)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .map((wishlist) => ({
      ...wishlist,
      product: enrichProduct(db.products.get(wishlist.productId)!)
    }));

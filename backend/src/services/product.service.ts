import { db, enrichProduct } from "../data/store";
import { notFound } from "../utils/httpError";

export interface ProductFilters {
  q?: string;
  categoryId?: string;
  minPrice?: number;
  maxPrice?: number;
  featured?: boolean;
  inStock?: boolean;
}

export const listCategories = () =>
  [...db.categories.values()].sort((a, b) => a.sortOrder - b.sortOrder);

export const listProducts = (filters: ProductFilters) => {
  const query = filters.q?.trim().toLowerCase();

  return [...db.products.values()]
    .filter((product) => product.status === "active")
    .filter((product) => !filters.categoryId || product.productCategoryId === filters.categoryId)
    .filter((product) => filters.minPrice === undefined || product.price >= filters.minPrice)
    .filter((product) => filters.maxPrice === undefined || product.price <= filters.maxPrice)
    .filter((product) => filters.featured === undefined || product.featured === filters.featured)
    .filter((product) => !filters.inStock || product.inventoryQuantity > 0)
    .filter((product) => {
      if (!query) {
        return true;
      }

      const category = db.categories.get(product.productCategoryId);
      return [
        product.title,
        product.description,
        product.brand,
        product.sku,
        product.tags.join(" "),
        category?.name
      ]
        .filter(Boolean)
        .some((value) => value!.toLowerCase().includes(query));
    })
    .sort((a, b) => Number(b.featured) - Number(a.featured) || a.title.localeCompare(b.title))
    .map(enrichProduct);
};

export const getProduct = (productId: string) => {
  const product = db.products.get(productId);

  if (!product || product.status !== "active") {
    throw notFound("Product not found");
  }

  return enrichProduct(product);
};

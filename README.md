# E-Commerce Shopify MVP

A demo-ready Shopify-style e-commerce product with a React Native Expo mobile app and a Node.js TypeScript backend. It is designed for retail stores, DTC brands, fashion brands, beauty brands, electronics sellers, grocery stores, and online businesses.

## Project Structure

- `mobile/` - Expo React Native app with splash, auth, home banners, featured products, categories, product listing, details, search/filter, cart, Stripe-ready checkout, order confirmation, order history, wishlist, and profile/address management.
- `backend/` - Node.js TypeScript API with JWT auth, product catalog, categories, product images, inventory-ready product model, cart, wishlist, orders, addresses, Stripe-style payment intents, and admin metrics.
- `docs/api.http` - REST client examples for the required endpoints and demo credentials.

## Backend Quick Start

```bash
cd backend
npm install
npm run build
npm start
```

The API listens on `http://127.0.0.1:5020` by default.

Demo users all use password `password123`:

- Customer: `customer@shop.test`
- Admin: `admin@shop.test`

Environment variables:

```bash
PORT=5020
HOST=127.0.0.1
JWT_SECRET=change-me
CORS_ORIGIN=*
PAYMENT_PROVIDER=stripe_mock
```

## Mobile Quick Start

```bash
cd mobile
npm install
npm start
```

Then open the Expo app with Expo Go, iOS simulator, Android emulator, or a local development build.

## Implemented Mobile Screens

- Splash screen
- Login and signup
- Home screen with banners and featured products
- Product category screen
- Product listing screen
- Product details screen
- Search and filter screen
- Cart screen
- Stripe checkout-ready screen
- Order confirmation screen
- Order history screen
- Wishlist screen
- User profile and address management

## Implemented Backend Endpoints

- `POST /auth/register`
- `POST /auth/login`
- `GET /users/me`
- `GET /products`
- `GET /products/:id`
- `GET /categories`
- `POST /cart/items`
- `GET /cart`
- `DELETE /cart/items/:id`
- `POST /wishlist`
- `GET /wishlist`
- `POST /orders`
- `GET /orders/my`
- `GET /orders/:id`
- `POST /payments/create-intent`
- `GET /admin/summary`

## Notes

This MVP uses in-memory storage so it can run quickly without database setup. The domain models mirror the requested database entities and can be moved to PostgreSQL, MySQL, MongoDB, Prisma, or TypeORM in the next iteration.

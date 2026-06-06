type RequestBody = Record<string, unknown>;

export class ApiService {
  constructor(
    private readonly baseUrl = 'http://localhost:5020',
    private readonly token?: string,
  ) {}

  register(body: RequestBody) {
    return this.post('/auth/register', body);
  }

  login(body: RequestBody) {
    return this.post('/auth/login', body);
  }

  products(query = '') {
    return this.get(`/products${query}`);
  }

  product(id: string) {
    return this.get(`/products/${id}`);
  }

  categories() {
    return this.get('/categories');
  }

  addCartItem(body: RequestBody) {
    return this.post('/cart/items', body);
  }

  cart() {
    return this.get('/cart');
  }

  removeCartItem(id: string) {
    return this.delete(`/cart/items/${id}`);
  }

  wishlist(productId: string) {
    return this.post('/wishlist', {productId});
  }

  wishlistItems() {
    return this.get('/wishlist');
  }

  createOrder(body: RequestBody) {
    return this.post('/orders', body);
  }

  myOrders() {
    return this.get('/orders/my');
  }

  createPaymentIntent(body: RequestBody) {
    return this.post('/payments/create-intent', body);
  }

  private async get(path: string) {
    const response = await fetch(`${this.baseUrl}${path}`, {
      headers: this.headers(),
    });
    return this.decode(response);
  }

  private async post(path: string, body: RequestBody) {
    const response = await fetch(`${this.baseUrl}${path}`, {
      method: 'POST',
      headers: this.headers(),
      body: JSON.stringify(body),
    });
    return this.decode(response);
  }

  private async delete(path: string) {
    const response = await fetch(`${this.baseUrl}${path}`, {
      method: 'DELETE',
      headers: this.headers(),
    });
    return this.decode(response);
  }

  private headers() {
    return {
      'Content-Type': 'application/json',
      ...(this.token ? {Authorization: `Bearer ${this.token}`} : {}),
    };
  }

  private async decode(response: Response) {
    const payload = await response.json();
    if (!response.ok) {
      throw new Error(payload.message ?? 'Request failed');
    }
    return payload;
  }
}

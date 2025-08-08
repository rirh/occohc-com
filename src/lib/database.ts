import { getCloudflareContext } from '@opennextjs/cloudflare';

import {
  CartItem,
  Order,
  OrderItem,
  RegisterData,
  User,
  UserAddress,
  UserSession,
} from './types';

export class DatabaseService {
  private db;
  constructor() {
    this.db = getCloudflareContext().env.DB;
  }
  // User operations
  async createUser(
    userData: RegisterData & { id: string; password_hash: string },
  ): Promise<User> {
    const { id, email, password_hash, name, phone } = userData;

    await this.db
      .prepare(
        'INSERT INTO users (id, email, password_hash, name, phone) VALUES (?, ?, ?, ?, ?)',
      )
      .bind(id, email, password_hash, name, phone || null)
      .run();

    return this.getUserById(id);
  }

  async getUserByEmail(email: string): Promise<User | null> {
    const result = await this.db
      .prepare(
        'SELECT id, email, name, phone, created_at, updated_at FROM users WHERE email = ?',
      )
      .bind(email)
      .first();

    return result as unknown as User | null;
  }

  async getUserById(id: string): Promise<User> {
    const result = await this.db
      .prepare(
        'SELECT id, email, name, phone, created_at, updated_at FROM users WHERE id = ?',
      )
      .bind(id)
      .first();

    if (!result) {
      throw new Error('User not found');
    }

    return result as unknown as User;
  }

  async getUserWithPassword(
    email: string,
  ): Promise<(User & { password_hash: string }) | null> {
    const result = await this.db
      .prepare('SELECT * FROM users WHERE email = ?')
      .bind(email)
      .first();

    return result as unknown as (User & { password_hash: string }) | null;
  }

  async updateUser(
    id: string,
    updates: Partial<Omit<User, 'id' | 'created_at' | 'updated_at'>>,
  ): Promise<User> {
    const fields = Object.keys(updates)
      .map((key) => `${key} = ?`)
      .join(', ');
    const values = Object.values(updates);

    await this.db
      .prepare(
        `UPDATE users SET ${fields}, updated_at = CURRENT_TIMESTAMP WHERE id = ?`,
      )
      .bind(...values, id)
      .run();

    return this.getUserById(id);
  }

  // Session operations
  async createSession(sessionData: {
    id: string;
    user_id: string;
    expires_at: string;
  }): Promise<UserSession> {
    const { id, user_id, expires_at } = sessionData;

    await this.db
      .prepare(
        'INSERT INTO user_sessions (id, user_id, expires_at) VALUES (?, ?, ?)',
      )
      .bind(id, user_id, expires_at)
      .run();

    const result = await this.db
      .prepare('SELECT * FROM user_sessions WHERE id = ?')
      .bind(id)
      .first();

    return result as unknown as UserSession;
  }

  async getSession(sessionId: string): Promise<UserSession | null> {
    const result = await this.db
      .prepare(
        'SELECT * FROM user_sessions WHERE id = ? AND expires_at > CURRENT_TIMESTAMP',
      )
      .bind(sessionId)
      .first();

    return result as unknown as UserSession | null;
  }

  async deleteSession(sessionId: string): Promise<void> {
    await this.db
      .prepare('DELETE FROM user_sessions WHERE id = ?')
      .bind(sessionId)
      .run();
  }

  async cleanExpiredSessions(): Promise<void> {
    await this.db
      .prepare(
        'DELETE FROM user_sessions WHERE expires_at <= CURRENT_TIMESTAMP',
      )
      .run();
  }

  // Cart operations
  async addToCart(cartData: {
    id: string;
    user_id: string;
    product_id: string;
    quantity: number;
  }): Promise<CartItem> {
    const { id, user_id, product_id, quantity } = cartData;

    // Check if item already exists
    const existing = await this.db
      .prepare('SELECT * FROM cart_items WHERE user_id = ? AND product_id = ?')
      .bind(user_id, product_id)
      .first();

    if (existing) {
      // Update quantity
      await this.db
        .prepare(
          'UPDATE cart_items SET quantity = quantity + ?, updated_at = CURRENT_TIMESTAMP WHERE user_id = ? AND product_id = ?',
        )
        .bind(quantity, user_id, product_id)
        .run();
    } else {
      // Insert new item
      await this.db
        .prepare(
          'INSERT INTO cart_items (id, user_id, product_id, quantity) VALUES (?, ?, ?, ?)',
        )
        .bind(id, user_id, product_id, quantity)
        .run();
    }

    const result = await this.db
      .prepare('SELECT * FROM cart_items WHERE user_id = ? AND product_id = ?')
      .bind(user_id, product_id)
      .first();

    return result as unknown as CartItem;
  }

  async getCartItems(user_id: string): Promise<CartItem[]> {
    const result = await this.db
      .prepare(
        'SELECT * FROM cart_items WHERE user_id = ? ORDER BY created_at DESC',
      )
      .bind(user_id)
      .all();

    return result.results as unknown as CartItem[];
  }

  async updateCartItem(
    user_id: string,
    product_id: string,
    quantity: number,
  ): Promise<CartItem> {
    if (quantity <= 0) {
      await this.removeFromCart(user_id, product_id);
      throw new Error('Item removed from cart');
    }

    await this.db
      .prepare(
        'UPDATE cart_items SET quantity = ?, updated_at = CURRENT_TIMESTAMP WHERE user_id = ? AND product_id = ?',
      )
      .bind(quantity, user_id, product_id)
      .run();

    const result = await this.db
      .prepare('SELECT * FROM cart_items WHERE user_id = ? AND product_id = ?')
      .bind(user_id, product_id)
      .first();

    return result as unknown as CartItem;
  }

  async removeFromCart(user_id: string, product_id: string): Promise<void> {
    await this.db
      .prepare('DELETE FROM cart_items WHERE user_id = ? AND product_id = ?')
      .bind(user_id, product_id)
      .run();
  }

  async clearCart(user_id: string): Promise<void> {
    await this.db
      .prepare('DELETE FROM cart_items WHERE user_id = ?')
      .bind(user_id)
      .run();
  }

  async getCartItemCount(user_id: string): Promise<number> {
    const result = await this.db
      .prepare('SELECT COUNT(*) as count FROM cart_items WHERE user_id = ?')
      .bind(user_id)
      .first();

    return (result as any)?.count || 0;
  }

  // Address operations
  async createAddress(addressData: UserAddress): Promise<UserAddress> {
    const {
      id,
      user_id,
      name,
      phone,
      address_line1,
      address_line2,
      city,
      state,
      postal_code,
      country,
      is_default,
    } = addressData;

    // If this is set as default, unset all other default addresses for this user
    if (is_default) {
      await this.db
        .prepare(
          'UPDATE user_addresses SET is_default = FALSE WHERE user_id = ?',
        )
        .bind(user_id)
        .run();
    }

    await this.db
      .prepare(
        'INSERT INTO user_addresses (id, user_id, name, phone, address_line1, address_line2, city, state, postal_code, country, is_default) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      )
      .bind(
        id,
        user_id,
        name,
        phone,
        address_line1,
        address_line2 || null,
        city,
        state,
        postal_code,
        country,
        is_default,
      )
      .run();

    const result = await this.db
      .prepare('SELECT * FROM user_addresses WHERE id = ?')
      .bind(id)
      .first();

    return result as unknown as UserAddress;
  }

  async getUserAddresses(user_id: string): Promise<UserAddress[]> {
    const result = await this.db
      .prepare(
        'SELECT * FROM user_addresses WHERE user_id = ? ORDER BY is_default DESC, created_at DESC',
      )
      .bind(user_id)
      .all();

    return result.results as unknown as UserAddress[];
  }

  async getDefaultAddress(user_id: string): Promise<UserAddress | null> {
    const result = await this.db
      .prepare(
        'SELECT * FROM user_addresses WHERE user_id = ? AND is_default = TRUE',
      )
      .bind(user_id)
      .first();

    return result as unknown as UserAddress | null;
  }

  // Order operations
  async createOrder(orderData: {
    id: string;
    user_id: string;
    total_amount: number;
    shipping_address_id?: string;
  }): Promise<Order> {
    const { id, user_id, total_amount, shipping_address_id } = orderData;

    await this.db
      .prepare(
        'INSERT INTO orders (id, user_id, total_amount, shipping_address_id) VALUES (?, ?, ?, ?)',
      )
      .bind(id, user_id, total_amount, shipping_address_id || null)
      .run();

    const result = await this.db
      .prepare('SELECT * FROM orders WHERE id = ?')
      .bind(id)
      .first();

    return result as unknown as Order;
  }

  async addOrderItem(orderItemData: {
    id: string;
    order_id: string;
    product_id: string;
    quantity: number;
    price: number;
  }): Promise<OrderItem> {
    const { id, order_id, product_id, quantity, price } = orderItemData;

    await this.db
      .prepare(
        'INSERT INTO order_items (id, order_id, product_id, quantity, price) VALUES (?, ?, ?, ?, ?)',
      )
      .bind(id, order_id, product_id, quantity, price)
      .run();

    const result = await this.db
      .prepare('SELECT * FROM order_items WHERE id = ?')
      .bind(id)
      .first();

    return result as unknown as OrderItem;
  }

  async getUserOrders(user_id: string): Promise<Order[]> {
    const result = await this.db
      .prepare(
        'SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC',
      )
      .bind(user_id)
      .all();

    return result.results as unknown as Order[];
  }

  async getOrderItems(order_id: string): Promise<OrderItem[]> {
    const result = await this.db
      .prepare('SELECT * FROM order_items WHERE order_id = ?')
      .bind(order_id)
      .all();

    return result.results as unknown as OrderItem[];
  }

  async updateOrderStatus(
    order_id: string,
    status: Order['status'],
  ): Promise<Order> {
    await this.db
      .prepare(
        'UPDATE orders SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
      )
      .bind(status, order_id)
      .run();

    const result = await this.db
      .prepare('SELECT * FROM orders WHERE id = ?')
      .bind(order_id)
      .first();

    return result as unknown as Order;
  }
}

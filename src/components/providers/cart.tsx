'use client';

import { CartProduct } from '@/lib/cart';
import React, { createContext, useContext, useEffect, useState } from 'react';

import { useAuth } from './auth';

interface CartContextType {
  items: CartProduct[];
  itemCount: number;
  total: number;
  loading: boolean;
  addToCart: (productId: string, quantity: number) => Promise<boolean>;
  updateQuantity: (productId: string, quantity: number) => Promise<boolean>;
  removeFromCart: (productId: string) => Promise<boolean>;
  clearCart: () => Promise<boolean>;
  refreshCart: () => Promise<void>;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartProduct[]>([]);
  const [itemCount, setItemCount] = useState(0);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();

  const refreshCart = async () => {
    if (!user) {
      setItems([]);
      setItemCount(0);
      return;
    }

    try {
      setLoading(true);
      const response = await fetch('/api/cart', {
        credentials: 'include',
      });

      if (response.ok) {
        const data = (await response.json()) as any;
        if (data.success) {
          setItems(data.data.items);
          setItemCount(data.data.itemCount);
          setTotal(
            data.data.items.reduce(
              (acc: number, item: CartProduct) =>
                acc + item.price * item.quantity,
              0,
            ),
          );
        }
      }
    } catch (error) {
      console.error('Refresh cart error:', error);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = async (
    productId: string,
    quantity: number,
  ): Promise<boolean> => {
    if (!user) return false;

    try {
      const response = await fetch('/api/cart/add', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({ product_id: productId, quantity }),
      });

      if (response.ok) {
        const data = (await response.json()) as any;
        if (data.success) {
          await refreshCart();
          return true;
        }
      }
      return false;
    } catch (error) {
      console.error('Add to cart error:', error);
      return false;
    }
  };

  const updateQuantity = async (
    productId: string,
    quantity: number,
  ): Promise<boolean> => {
    if (!user) return false;

    try {
      const response = await fetch(`/api/cart/update?product_id=${productId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({ quantity }),
      });

      if (response.ok) {
        const data = (await response.json()) as any;
        if (data.success) {
          await refreshCart();
          return true;
        }
      }
      return false;
    } catch (error) {
      console.error('Update cart error:', error);
      return false;
    }
  };

  const removeFromCart = async (productId: string): Promise<boolean> => {
    if (!user) return false;

    try {
      const response = await fetch(`/api/cart/update?product_id=${productId}`, {
        method: 'DELETE',
        credentials: 'include',
      });

      if (response.ok) {
        const data = (await response.json()) as any;
        if (data.success) {
          // Update local state
          const newItems = items.filter((item) => item.id !== productId);
          setItems(newItems);
          setItemCount(newItems.reduce((acc, item) => acc + item.quantity, 0));
          setTotal(
            newItems.reduce((acc, item) => acc + item.price * item.quantity, 0),
          );
          return true;
        }
      }
      return false;
    } catch (error) {
      console.error('Remove from cart error:', error);
      return false;
    }
  };

  const clearCart = async (): Promise<boolean> => {
    if (!user) return false;

    try {
      const response = await fetch('/api/cart/clear', {
        method: 'DELETE',
        credentials: 'include',
      });

      if (response.ok) {
        const data = (await response.json()) as any;
        if (data.success) {
          setItems([]);
          setItemCount(0);
          setTotal(0);
          return true;
        }
      }
      return false;
    } catch (error) {
      console.error('Clear cart error:', error);
      return false;
    }
  };

  useEffect(() => {
    if (user) {
      refreshCart();
    } else {
      setItems([]);
      setItemCount(0);
      setTotal(0);
    }
  }, [user]);

  const value = {
    items,
    itemCount,
    total,
    loading,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    refreshCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}

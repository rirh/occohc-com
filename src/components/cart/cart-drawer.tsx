'use client';

import { useAuth } from '@/components/providers/auth';
import { useCart } from '@/components/providers/cart';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { siteConfig } from '@/config/site';
import { Minus, Plus, ShoppingCart, Trash2, X } from 'lucide-react';
import { useState } from 'react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const {
    items,
    itemCount,
    loading,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCart();
  const { user } = useAuth();
  const [updating, setUpdating] = useState<string | null>(null);

  const getProductById = (productId: string) => {
    return siteConfig.products.find((p) => p.id.toString() === productId);
  };

  const handleUpdateQuantity = async (
    productId: string,
    newQuantity: number,
  ) => {
    setUpdating(productId);
    await updateQuantity(productId, newQuantity);
    setUpdating(null);
  };

  const handleRemoveItem = async (productId: string) => {
    setUpdating(productId);
    await removeFromCart(productId);
    setUpdating(null);
  };

  const calculateTotal = () => {
    return items.reduce((total, item) => {
      const product = getProductById(item.product_id);
      return total + (product?.price || 0) * item.quantity;
    }, 0);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50">
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-background shadow-lg">
        <div className="flex h-full flex-col">
          {/* Header */}
          <div className="flex items-center justify-between border-b p-4">
            <div className="flex items-center gap-2">
              <ShoppingCart className="h-5 w-5" />
              <h2 className="text-lg font-semibold">Shopping Cart</h2>
              {itemCount > 0 && <Badge variant="secondary">{itemCount}</Badge>}
            </div>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-4">
            {!user ? (
              <Alert>
                <AlertDescription>
                  Please sign in to view your cart items.
                </AlertDescription>
              </Alert>
            ) : loading ? (
              <div className="text-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
                <p className="mt-2 text-muted-foreground">Loading cart...</p>
              </div>
            ) : items.length === 0 ? (
              <div className="text-center py-8">
                <ShoppingCart className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">Your cart is empty</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Add some products to get started
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {items.map((item) => {
                  const product = getProductById(item.product_id);
                  if (!product) return null;

                  const isUpdating = updating === item.product_id;

                  return (
                    <Card key={item.id}>
                      <CardContent className="p-4">
                        <div className="flex gap-3">
                          <div className="w-16 h-16 bg-muted rounded-md overflow-hidden flex-shrink-0">
                            {product.images && product.images.length > 0 && (
                              <img
                                src={product.images[0]}
                                alt={product.name}
                                className="w-full h-full object-cover"
                              />
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="font-medium text-sm leading-tight">
                              {product.name}
                            </h3>
                            <p className="text-lg font-semibold mt-1">
                              ${product.price}
                            </p>
                            <div className="flex items-center justify-between mt-2">
                              <div className="flex items-center gap-2">
                                <Button
                                  variant="outline"
                                  size="sm"
                                  className="h-6 w-6 p-0"
                                  onClick={() =>
                                    handleUpdateQuantity(
                                      item.product_id,
                                      item.quantity - 1,
                                    )
                                  }
                                  disabled={isUpdating || item.quantity <= 1}
                                >
                                  <Minus className="h-3 w-3" />
                                </Button>
                                <span className="text-sm font-medium min-w-[2ch] text-center">
                                  {item.quantity}
                                </span>
                                <Button
                                  variant="outline"
                                  size="sm"
                                  className="h-6 w-6 p-0"
                                  onClick={() =>
                                    handleUpdateQuantity(
                                      item.product_id,
                                      item.quantity + 1,
                                    )
                                  }
                                  disabled={isUpdating}
                                >
                                  <Plus className="h-3 w-3" />
                                </Button>
                              </div>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-6 w-6 p-0 text-destructive hover:text-destructive"
                                onClick={() =>
                                  handleRemoveItem(item.product_id)
                                }
                                disabled={isUpdating}
                              >
                                <Trash2 className="h-3 w-3" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            )}
          </div>

          {/* Footer */}
          {user && items.length > 0 && (
            <div className="border-t p-4 space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-lg font-semibold">Total:</span>
                <span className="text-lg font-semibold">
                  ${calculateTotal().toFixed(2)}
                </span>
              </div>
              <div className="space-y-2">
                <Button className="w-full" size="lg">
                  Proceed to Checkout
                </Button>
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={clearCart}
                  disabled={loading}
                >
                  Clear Cart
                </Button>
              </div>
              <p className="text-xs text-muted-foreground text-center">
                Secure checkout powered by INPUSLIN
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

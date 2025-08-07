'use client';

import { AuthModal } from '@/components/auth/auth-modal';
import { useAuth } from '@/components/providers/auth';
import { useCart } from '@/components/providers/cart';
import { Button } from '@/components/ui/button';
import { Check, Minus, Plus, ShoppingCart } from 'lucide-react';
import { useState } from 'react';

interface AddToCartButtonProps {
  productId: string;
  variant?: 'default' | 'outline' | 'secondary';
  size?: 'sm' | 'default' | 'lg';
  className?: string;
  showQuantitySelector?: boolean;
}

export function AddToCartButton({
  productId,
  variant = 'default',
  size = 'default',
  className = '',
  showQuantitySelector = false,
}: AddToCartButtonProps) {
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);

  const { user } = useAuth();
  const { addToCart } = useCart();

  const handleAddToCart = async () => {
    if (!user) {
      setShowAuthModal(true);
      return;
    }

    setLoading(true);
    const success = await addToCart(productId, quantity);

    if (success) {
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 2000);
    }

    setLoading(false);
  };

  const incrementQuantity = () => {
    setQuantity((prev) => Math.min(prev + 1, 10)); // Max 10 items
  };

  const decrementQuantity = () => {
    setQuantity((prev) => Math.max(prev - 1, 1)); // Min 1 item
  };

  if (showSuccess) {
    return (
      <Button variant="outline" size={size} className={className} disabled>
        <Check className="mr-2 h-4 w-4 text-green-500" />
        Added to Cart
      </Button>
    );
  }

  return (
    <>
      <div className={`flex items-center gap-2 ${className}`}>
        {showQuantitySelector && (
          <div className="flex items-center border rounded-md">
            <Button
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0"
              onClick={decrementQuantity}
              disabled={quantity <= 1}
            >
              <Minus className="h-3 w-3" />
            </Button>
            <span className="px-3 py-1 text-sm font-medium min-w-[2ch] text-center">
              {quantity}
            </span>
            <Button
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0"
              onClick={incrementQuantity}
              disabled={quantity >= 10}
            >
              <Plus className="h-3 w-3" />
            </Button>
          </div>
        )}

        <Button
          variant={variant}
          size={size}
          onClick={handleAddToCart}
          disabled={loading}
          className="flex-1"
        >
          {loading ? (
            <div className="mr-2 h-4 w-4 animate-spin rounded-full border-b-2 border-current" />
          ) : (
            <ShoppingCart className="mr-2 h-4 w-4" />
          )}
          {loading ? 'Adding...' : 'Add to Cart'}
        </Button>
      </div>

      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        defaultTab="login"
      />
    </>
  );
}

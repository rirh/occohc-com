'use client';

import { AddressForm } from '@/components/address-form';
import { useCart } from '@/components/providers/cart';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { siteConfig } from '@/config/site';
import { formatPrice } from '@/lib/utils';
import type { AddressFormData } from '@/lib/validations/address';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { toast } from 'sonner';

export default function CheckoutPage() {
  const { items, total, clearCart } = useCart();
  const router = useRouter();
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleCheckout = async (data: AddressFormData) => {
    setIsDialogOpen(true);
  };

  const handleConfirmContact = () => {
    toast.success('Order request submitted successfully');
    clearCart();
    router.push('/');
  };

  if (items.length === 0) {
    router.push('/cart');
    return null;
  }

  return (
    <div className="container mx-auto py-8 px-4">
      <h1 className="text-3xl font-bold mb-8">Checkout</h1>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Billing Information */}
        <div>
          <Card className="p-6">
            <AddressForm
              onSubmit={handleCheckout}
              submitButton={
                <Button type="submit" className="w-full" size="lg">
                  Place Order
                </Button>
              }
            />
          </Card>
        </div>

        {/* Order Summary */}
        <div>
          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
            <div className="space-y-4">
              {items.map((item) => (
                <div key={item.id} className="flex justify-between">
                  <div>
                    <span className="font-medium">{item.name}</span>
                    <span className="text-muted-foreground ml-2">
                      ×{item.quantity}
                    </span>
                  </div>
                  <span>{formatPrice(item.price * item.quantity)}</span>
                </div>
              ))}

              <div className="border-t pt-4">
                <div className="flex justify-between font-semibold text-lg">
                  <span>Total</span>
                  <span>{formatPrice(total)}</span>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Contact Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Contact for Payment</DialogTitle>
            <DialogDescription>
              Thank you for your order! To complete the payment, please contact
              us at:
              <div className="mt-4 p-4 bg-muted rounded-lg">
                <p className="font-medium">{siteConfig.footer.contact.email}</p>
              </div>
              Please include your order details in the email. We will process
              your order once the payment is confirmed.
              <br />
              <br />
              Payment and Purchase Declaration
              <br />
              To make a purchase and proceed with payment, please contact our
              customer service team by email, providing the product model you
              wish to purchase. We will offer personalized 1:1 assistance and
              provide you with the relevant payment instructions.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="secondary" onClick={() => setIsDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleConfirmContact}>
              I&apos;ll Contact Support
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

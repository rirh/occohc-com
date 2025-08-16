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
  const { checkout } = siteConfig;

  const handleCheckout = async (data: AddressFormData) => {
    setIsDialogOpen(true);
  };

  const handleConfirmContact = () => {
    toast.success(checkout.messages.success);
    clearCart();
    router.push('/');
  };

  if (items.length === 0) {
    router.push('/cart');
    return null;
  }

  return (
    <div className="container mx-auto py-8 px-4">
      <h1 className="text-3xl font-bold mb-8">{checkout.title}</h1>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Billing Information */}
        <div>
          <Card className="p-6">
            <AddressForm
              onSubmit={handleCheckout}
              submitButton={
                <Button type="submit" className="w-full" size="lg">
                  {checkout.billingSection.submitButtonText}
                </Button>
              }
            />
          </Card>
        </div>

        {/* Order Summary */}
        <div>
          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-4">
              {checkout.orderSummary.title}
            </h2>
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
                  <span>{checkout.orderSummary.totalLabel}</span>
                  <span>{formatPrice(total)}</span>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Contact Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{checkout.contactDialog.title}</DialogTitle>
            <DialogDescription className="space-y-4">
              <p>{checkout.contactDialog.description}</p>

              <div className="p-4 bg-muted rounded-lg">
                <p className="font-medium">{siteConfig.footer.contact.email}</p>
              </div>

              <p>
                Please include your order details in the email. We will process
                your order once the payment is confirmed.
              </p>

              <div className="border-t pt-4">
                <h4 className="font-semibold mb-2">
                  {checkout.contactDialog.paymentDeclaration.title}
                </h4>
                <p className="text-sm">
                  {checkout.contactDialog.paymentDeclaration.content}
                </p>
              </div>

              <div className="border-t pt-4">
                <h4 className="font-semibold mb-2">
                  Bank Transfer Information
                </h4>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <strong>Bank Name:</strong> {checkout.paymentInfo.bankName}
                  </div>
                  <div>
                    <strong>Account Type:</strong>{' '}
                    {checkout.paymentInfo.accountType}
                  </div>
                  <div>
                    <strong>Routing (ABA):</strong>{' '}
                    {checkout.paymentInfo.routingNumber}
                  </div>
                  <div>
                    <strong>SWIFT Code:</strong>{' '}
                    {checkout.paymentInfo.swiftCode}
                  </div>
                  <div className="col-span-2">
                    <strong>Account Number:</strong>{' '}
                    {checkout.paymentInfo.accountNumber}
                  </div>
                  <div className="col-span-2">
                    <strong>Beneficiary Name:</strong>{' '}
                    {checkout.paymentInfo.beneficiaryName}
                  </div>
                  <div className="col-span-2">
                    <strong>Bank Address:</strong>{' '}
                    {checkout.paymentInfo.bankAddress}
                  </div>
                </div>
              </div>
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="secondary" onClick={() => setIsDialogOpen(false)}>
              {checkout.contactDialog.buttons.cancel}
            </Button>
            <Button onClick={handleConfirmContact}>
              {checkout.contactDialog.buttons.confirm}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

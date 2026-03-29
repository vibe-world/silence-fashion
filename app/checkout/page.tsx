'use client';

import { useState } from 'react';
import { useCartStore } from '@/store/useCartStore';
import { formatPrice } from '@/lib/utils';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';

export default function CheckoutPage() {
  const router = useRouter();
  const { items, getTotal, clearCart } = useCartStore();
  const [step, setStep] = useState<'shipping' | 'payment'>('shipping');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const total = getTotal();
  const shipping = 0;
  const finalTotal = total + shipping;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 'shipping') {
      setStep('payment');
    } else {
      setIsSubmitting(true);
      setTimeout(() => {
        setIsSubmitting(false);
        setIsSuccess(true);
        clearCart();
        setTimeout(() => {
          router.push('/');
        }, 2000);
      }, 1500);
    }
  };

  if (items.length === 0) {
    router.push('/cart');
    return null;
  }

  return (
    <div className="min-h-screen pt-32 pb-20 bg-surface">
      <div className="max-w-7xl mx-auto px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <h1 className="font-headline text-6xl md:text-8xl italic tracking-tighter mb-4">
            Checkout
          </h1>
          <div className="flex items-center gap-4 mt-8">
            <div
              className={`flex items-center gap-2 ${
                step === 'shipping' ? 'text-primary' : 'text-primary'
              }`}
            >
              {step === 'payment' ? (
                <span className="material-symbols-outlined text-[16px]">check</span>
              ) : null}
              <span className={`font-label text-xs uppercase tracking-widest ${step === 'payment' ? 'opacity-60' : ''}`}>
                1. Shipping
              </span>
            </div>
            <div className="h-[1px] w-8 bg-outline-variant/20"></div>
            <div
              className={`flex items-center gap-2 ${
                step === 'payment' ? 'text-primary' : 'text-primary/40'
              }`}
            >
              <span className="font-label text-xs uppercase tracking-widest">
                2. Payment
              </span>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Form */}
          <div className="lg:col-span-2">
            {isSuccess ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-surface-container-low p-12 text-center"
              >
                <div className="w-16 h-16 bg-primary text-on-primary rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="material-symbols-outlined text-3xl">check</span>
                </div>
                <h2 className="font-headline text-4xl italic tracking-tighter mb-4">
                  Order Confirmed
                </h2>
                <p className="font-body text-primary/70 mb-8">
                  Thank you for your order. We are preparing it for shipment.
                </p>
                <p className="font-label text-xs uppercase tracking-widest text-primary/40">
                  Redirecting to homepage...
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-12">
              {step === 'shipping' && (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-8"
                >
                  <h2 className="font-headline text-3xl italic tracking-tighter">
                    Shipping Information
                  </h2>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Input label="First Name" required />
                    <Input label="Last Name" required />
                  </div>

                  <Input label="Email Address" type="email" required />
                  <Input label="Phone Number" type="tel" required />
                  <Input label="Address Line 1" required />
                  <Input label="Address Line 2" />

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <Input label="City" required />
                    <Input label="State / Province" required />
                    <Input label="Postal Code" required />
                  </div>

                  <Input label="Country" required />
                </motion.div>
              )}

              {step === 'payment' && (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-8"
                >
                  <h2 className="font-headline text-3xl italic tracking-tighter">
                    Payment Information
                  </h2>

                  <div className="bg-surface-container-low p-6 border border-outline-variant/20">
                    <p className="font-label text-xs uppercase tracking-widest mb-4">
                      Payment Method
                    </p>
                    <div className="space-y-3">
                      <label className="flex items-center gap-3 cursor-pointer">
                        <input
                          type="radio"
                          name="payment"
                          defaultChecked
                          className="w-4 h-4"
                        />
                        <span className="text-sm">Credit / Debit Card</span>
                      </label>
                      <label className="flex items-center gap-3 cursor-pointer opacity-50">
                        <input
                          type="radio"
                          name="payment"
                          disabled
                          className="w-4 h-4"
                        />
                        <span className="text-sm">
                          PayPal (Coming Soon)
                        </span>
                      </label>
                    </div>
                  </div>

                  <Input label="Card Number" placeholder="1234 5678 9012 3456" required />

                  <div className="grid grid-cols-2 gap-6">
                    <Input label="Expiry Date" placeholder="MM/YY" required />
                    <Input label="CVV" placeholder="123" required />
                  </div>

                  <Input label="Cardholder Name" required />

                  <div className="bg-surface-container-low p-6">
                    <p className="text-xs text-primary/60">
                      This is a demo checkout. No actual payment will be processed.
                    </p>
                  </div>
                </motion.div>
              )}

              <div className="flex gap-4">
                {step === 'payment' && (
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={() => setStep('shipping')}
                    disabled={isSubmitting}
                  >
                    Back
                  </Button>
                )}
                <Button type="submit" variant="primary" className="flex-1 flex justify-center items-center gap-2" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <span className="inline-block w-3 h-3 border-2 border-on-primary/30 border-t-on-primary rounded-none animate-spin" />
                      Processing...
                    </>
                  ) : step === 'shipping' ? (
                    'Continue to Payment'
                  ) : (
                    'Place Order'
                  )}
                </Button>
              </div>
            </form>
            )}
          </div>

          {/* Order Summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-1"
          >
            <div className="sticky top-32 bg-surface-container-low p-8 space-y-6">
              <h2 className="font-headline text-2xl italic tracking-tighter">
                Order Summary
              </h2>

              <div className="space-y-4">
                {items.map((item) => (
                  <div
                    key={`${item.productId}-${item.size}`}
                    className="flex justify-between text-sm pb-3 border-b border-outline-variant/10"
                  >
                    <div className="flex-1">
                      <p className="font-label text-xs uppercase tracking-widest">
                        {item.product.name}
                      </p>
                      <p className="text-xs text-primary/60 mt-1">
                        Size: {item.size} × {item.quantity}
                      </p>
                    </div>
                    <span className="font-headline italic">
                      {formatPrice(item.product.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="space-y-3 py-6 border-y border-outline-variant/15">
                <div className="flex justify-between text-sm">
                  <span className="font-label uppercase tracking-widest">
                    Subtotal
                  </span>
                  <span>{formatPrice(total)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="font-label uppercase tracking-widest">
                    Shipping
                  </span>
                  <span className="text-secondary">Free</span>
                </div>
              </div>

              <div className="flex justify-between items-center pt-2">
                <span className="font-label text-sm uppercase tracking-widest">
                  Total
                </span>
                <span className="font-headline text-3xl italic">
                  {formatPrice(finalTotal)}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

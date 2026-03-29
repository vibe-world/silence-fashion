'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { useCartStore } from '@/store/useCartStore';
import { formatPrice } from '@/lib/utils';
import Button from '@/components/ui/Button';
import { motion } from 'framer-motion';

const FREE_SHIPPING_THRESHOLD = 5000;

export default function CartPage() {
  const { items, updateQuantity, removeItem, getTotal } = useCartStore();
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState(false);

  const total = getTotal();
  const shipping = 0; // Free shipping
  const finalTotal = total + shipping;
  const shippingRemainder = Math.max(0, FREE_SHIPPING_THRESHOLD - total);

  const handlePromo = () => {
    // UI-only: accept any non-empty code
    if (promoCode.trim().length >= 3) {
      setPromoApplied(true);
      setPromoError(false);
    } else {
      setPromoError(true);
      setPromoApplied(false);
    }
  };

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
            Shopping Cart
          </h1>
          <p className="font-label text-xs uppercase tracking-widest text-primary/40">
            {items.length} {items.length === 1 ? 'Item' : 'Items'}
          </p>
        </motion.div>

        {items.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-center py-20"
          >
            <span className="material-symbols-outlined text-8xl mb-8 opacity-20 block">
              shopping_bag
            </span>
            <p className="font-label text-sm uppercase tracking-widest text-primary/40 mb-8">
              Your cart is empty
            </p>
            <Link href="/shop">
              <Button variant="primary">Continue Shopping</Button>
            </Link>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-8">
              {/* Free shipping progress banner */}
              <div className="bg-surface-container-low p-4 mb-2">
                {shippingRemainder > 0 ? (
                  <>
                    <p className="font-label text-[11px] uppercase tracking-widest text-primary/70 mb-2">
                      Add <span className="text-primary font-bold">{formatPrice(shippingRemainder)}</span> more for free shipping
                    </p>
                    <div className="w-full h-[2px] bg-outline-variant/20">
                      <div
                        className="h-full bg-primary transition-all duration-500"
                        style={{ width: `${Math.min(100, (total / FREE_SHIPPING_THRESHOLD) * 100)}%` }}
                      />
                    </div>
                  </>
                ) : (
                  <p className="font-label text-[11px] uppercase tracking-widest text-secondary flex items-center gap-2">
                    <span className="material-symbols-outlined text-[14px]">check_circle</span>
                    You've unlocked free shipping!
                  </p>
                )}
              </div>
              {items.map((item, index) => (
                <motion.div
                  key={`${item.productId}-${item.size}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex gap-6 pb-8 border-b border-outline-variant/15"
                >
                  <Link
                    href={`/product/${item.product.slug}`}
                    className="relative w-32 h-40 flex-shrink-0 overflow-hidden group"
                  >
                    <Image
                      src={item.product.images.main}
                      alt={item.product.name}
                      fill
                      className="object-cover group-hover:opacity-80 transition-opacity"
                      sizes="150px"
                    />
                  </Link>

                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <Link
                        href={`/product/${item.product.slug}`}
                        className="font-label text-sm uppercase tracking-widest hover:opacity-70 transition-opacity"
                      >
                        {item.product.name}
                      </Link>
                      <p className="text-sm text-primary/60 mt-1">
                        Size: {item.size}
                      </p>
                      {item.product.label && (
                        <p className="font-label text-[10px] uppercase tracking-widest text-primary/40 mt-1">
                          {item.product.label}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center gap-4 border border-outline-variant/20 px-4 py-2">
                        <button
                          onClick={() =>
                            updateQuantity(
                              item.productId,
                              item.size,
                              item.quantity - 1
                            )
                          }
                          className="text-sm hover:opacity-70"
                          aria-label="Decrease quantity"
                        >
                          −
                        </button>
                        <span className="text-sm w-8 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(
                              item.productId,
                              item.size,
                              item.quantity + 1
                            )
                          }
                          className="text-sm hover:opacity-70"
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>

                      <div className="text-right">
                        <p className="font-headline italic text-2xl">
                          {formatPrice(item.product.price * item.quantity)}
                        </p>
                        <button
                          onClick={() => removeItem(item.productId, item.size)}
                          className="text-xs uppercase tracking-widest text-error hover:opacity-70 mt-2"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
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

                {/* Promo code */}
                <div className="pt-2">
                  <p className="font-label text-[10px] uppercase tracking-widest text-primary/50 mb-2">Promo Code</p>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={promoCode}
                      onChange={(e) => { setPromoCode(e.target.value); setPromoError(false); setPromoApplied(false); }}
                      placeholder="Enter code"
                      className="flex-1 bg-transparent border border-outline-variant/20 px-3 py-2 font-label text-xs uppercase tracking-widest text-primary placeholder:text-primary/30 outline-none focus:border-outline-variant/50 transition-colors"
                    />
                    <button
                      onClick={handlePromo}
                      className="px-4 py-2 bg-primary text-on-primary font-label text-[10px] uppercase tracking-widest hover:bg-primary-fixed transition-colors"
                    >
                      Apply
                    </button>
                  </div>
                  {promoApplied && (
                    <p className="mt-1.5 flex items-center gap-1 font-label text-[10px] uppercase tracking-widest text-secondary">
                      <span className="material-symbols-outlined text-[12px]">check</span>
                      Code applied
                    </p>
                  )}
                  {promoError && (
                    <p className="mt-1.5 font-label text-[10px] uppercase tracking-widest text-error">
                      Invalid code
                    </p>
                  )}
                </div>

                <Link href="/checkout" className="block">
                  <Button variant="primary" className="w-full">
                    Proceed to Checkout
                  </Button>
                </Link>

                <Link href="/shop" className="block">
                  <Button variant="secondary" className="w-full">
                    Continue Shopping
                  </Button>
                </Link>

                <div className="pt-6 space-y-3 text-xs text-primary/60">
                  <p className="flex items-start gap-2">
                    <span className="material-symbols-outlined text-sm">
                      local_shipping
                    </span>
                    <span>Free shipping on all orders</span>
                  </p>
                  <p className="flex items-start gap-2">
                    <span className="material-symbols-outlined text-sm">
                      replay
                    </span>
                    <span>30-day return policy</span>
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
}

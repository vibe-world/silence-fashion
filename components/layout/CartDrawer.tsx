'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useUIStore } from '@/store/useUIStore';
import { useCartStore } from '@/store/useCartStore';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { formatPrice } from '@/lib/utils';

export default function CartDrawer() {
  const { isCartDrawerOpen, closeCartDrawer } = useUIStore();
  const { items, updateQuantity, removeItem, getTotal } = useCartStore();

  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState(false);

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

  useEffect(() => {
    if (isCartDrawerOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isCartDrawerOpen]);

  const total = getTotal();

  return (
    <AnimatePresence>
      {isCartDrawerOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[60]"
            onClick={closeCartDrawer}
          />

          {/* Cart Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed inset-y-0 right-0 w-full md:w-[500px] z-[70] bg-white dark:bg-black flex flex-col h-full shadow-2xl"
          >
            {/* Header */}
            <div className="flex justify-between items-center p-8 border-b border-outline-variant/15">
              <h2 className="font-headline text-2xl italic">Your Cart</h2>
              <button
                onClick={closeCartDrawer}
                className="material-symbols-outlined text-primary dark:text-white hover:opacity-70 transition-opacity"
                aria-label="Close cart"
              >
                close
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-8">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <span className="material-symbols-outlined text-6xl mb-4 opacity-20">
                    shopping_bag
                  </span>
                  <p className="font-label text-sm uppercase tracking-widest text-primary/40">
                    Your cart is empty
                  </p>
                </div>
              ) : (
                <div className="space-y-8">
                  {items.map((item) => (
                    <div
                      key={`${item.productId}-${item.size}`}
                      className="flex gap-4 border-b border-outline-variant/15 pb-6"
                    >
                      <div className="relative w-24 h-32 flex-shrink-0">
                        <Image
                          src={item.product.images.main}
                          alt={item.product.name}
                          fill
                          className="object-cover"
                        />
                      </div>

                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <Link
                            href={`/product/${item.product.slug}`}
                            onClick={closeCartDrawer}
                            className="font-label text-xs uppercase tracking-widest hover:opacity-70"
                          >
                            {item.product.name}
                          </Link>
                          <p className="text-xs text-primary/60 mt-1">
                            Size: {item.size}
                          </p>
                          <p className="font-headline italic text-lg mt-2">
                            {formatPrice(item.product.price)}
                          </p>
                        </div>

                        <div className="flex items-center justify-between mt-4">
                          <div className="flex items-center gap-3 border border-outline-variant/20 px-3 py-1">
                            <button
                              onClick={() =>
                                updateQuantity(
                                  item.productId,
                                  item.size,
                                  item.quantity - 1
                                )
                              }
                              className="text-xs hover:opacity-70"
                              aria-label="Decrease quantity"
                            >
                              −
                            </button>
                            <span className="text-xs w-6 text-center">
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
                              className="text-xs hover:opacity-70"
                              aria-label="Increase quantity"
                            >
                              +
                            </button>
                          </div>

                          <button
                            onClick={() =>
                              removeItem(item.productId, item.size)
                            }
                            className="text-xs uppercase tracking-widest text-error hover:opacity-70"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-outline-variant/15 p-8 space-y-6">
                <div className="flex justify-between items-center">
                  <span className="font-label text-sm uppercase tracking-widest">
                    Total
                  </span>
                  <span className="font-headline text-3xl italic">
                    {formatPrice(total)}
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

                <Link
                  href="/checkout"
                  onClick={closeCartDrawer}
                  className="block w-full bg-primary text-on-primary py-5 font-label text-xs uppercase tracking-widest text-center hover:bg-primary-fixed transition-colors"
                >
                  Proceed to Checkout
                </Link>

                <Link
                  href="/cart"
                  onClick={closeCartDrawer}
                  className="block w-full bg-surface border border-outline-variant/20 text-primary py-5 font-label text-xs uppercase tracking-widest text-center hover:border-outline-variant/40 transition-colors"
                >
                  View Cart
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

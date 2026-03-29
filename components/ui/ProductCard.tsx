'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { Product } from '@/types';
import { formatPrice } from '@/lib/utils';
import { useCartStore } from '@/store/useCartStore';
import { useUIStore } from '@/store/useUIStore';
import { motion, AnimatePresence } from 'framer-motion';

interface ProductCardProps {
  product: Product;
  className?: string;
}

export default function ProductCard({ product, className }: ProductCardProps) {
  const [wishlisted, setWishlisted] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [quickSize, setQuickSize] = useState('');
  const [cartState, setCartState] = useState<'idle' | 'loading' | 'success'>('idle');

  // Magnetic effect state
  const cardRef = useRef<HTMLDivElement>(null);
  const [magnet, setMagnet] = useState({ x: 0, y: 0 });

  // Load wishlist state on mount
  useEffect(() => {
    const saved = localStorage.getItem(`wishlist_${product.id}`);
    if (saved === '1') setWishlisted(true);
  }, [product.id]);

  const toggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setWishlisted((w) => {
      const next = !w;
      if (next) localStorage.setItem(`wishlist_${product.id}`, '1');
      else localStorage.removeItem(`wishlist_${product.id}`);
      return next;
    });
  };

  const addItem = useCartStore((s) => s.addItem);
  const openCartDrawer = useUIStore((s) => s.openCartDrawer);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    setMagnet({
      x: (e.clientX - cx) * 0.06,
      y: (e.clientY - cy) * 0.06,
    });
  };

  const resetMagnet = () => setMagnet({ x: 0, y: 0 });

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!quickSize || cartState !== 'idle') return;
    setCartState('loading');
    setTimeout(() => {
      addItem(product, quickSize);
      setCartState('success');
      setTimeout(() => {
        setCartState('idle');
        setQuickSize('');
        openCartDrawer();
      }, 1200);
    }, 500);
  };

  return (
    <motion.div
      ref={cardRef}
      className={`group cursor-pointer relative select-none ${className || ''}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.5 }}
      style={{ transform: `translate(${magnet.x}px, ${magnet.y}px)`, transition: 'transform 0.25s ease-out' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => { resetMagnet(); setHovered(false); setQuickSize(''); }}
      onMouseEnter={() => setHovered(true)}
    >
      {/* Image wrapper */}
      <Link href={`/product/${product.slug}`} tabIndex={-1}>
        <div className="aspect-[3/4] overflow-hidden relative mb-6">
          {/* Hover scale wrapper */}
          <div
            className="w-full h-full transition-transform duration-700 ease-out group-hover:scale-[1.02]"
          >
            <Image
              src={product.images.main}
              alt={product.name}
              fill
              className="object-cover group-hover:opacity-0 transition-opacity duration-700 delay-100"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
            <Image
              src={product.images.hover}
              alt={`${product.name} detail`}
              fill
              className="absolute inset-0 object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-100"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </div>

          {/* Wishlist button — top-right */}
          <button
            onClick={toggleWishlist}
            aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            className="absolute top-3 right-3 z-10 w-8 h-8 flex items-center justify-center bg-surface/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-surface"
          >
            <span
              className="material-symbols-outlined text-[18px] transition-colors duration-200"
              style={{ fontVariationSettings: wishlisted ? "'FILL' 1" : "'FILL' 0" }}
            >
              favorite
            </span>
          </button>

          {/* Quick-add overlay */}
          <AnimatePresence>
            {hovered && (
              <motion.div
                key="quick-add"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 4 }}
                transition={{ duration: 0.2 }}
                className="absolute bottom-0 left-0 right-0 bg-surface/95 backdrop-blur-sm p-3"
                onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}
              >
                {/* Size pills */}
                <div className="flex gap-1.5 mb-2 flex-wrap">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={(e) => { e.preventDefault(); e.stopPropagation(); setQuickSize(size); }}
                      className={`px-2.5 py-1 font-label text-[10px] uppercase tracking-widest transition-all duration-200 ${
                        quickSize === size
                          ? 'bg-primary text-on-primary'
                          : 'bg-surface border border-outline-variant/30 text-primary hover:border-outline-variant/60'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>

                <button
                  onClick={(e) => { e.preventDefault(); e.stopPropagation(); handleQuickAdd(e); }}
                  disabled={!quickSize || cartState !== 'idle'}
                  className={`w-full py-2.5 font-label text-[10px] uppercase tracking-widest flex items-center justify-center gap-1.5 transition-all duration-200 ${
                    !quickSize
                      ? 'bg-surface-container-high text-primary/40 cursor-not-allowed'
                      : cartState === 'success'
                      ? 'bg-tertiary text-on-tertiary'
                      : 'bg-primary text-on-primary hover:bg-primary-fixed'
                  }`}
                >
                  {cartState === 'loading' && (
                    <span className="inline-block w-3 h-3 border-2 border-on-primary/30 border-t-on-primary rounded-none animate-spin" />
                  )}
                  {cartState === 'success' && (
                    <span className="material-symbols-outlined text-[13px]">check</span>
                  )}
                  {cartState === 'loading' ? 'Adding…' : cartState === 'success' ? 'Added' : quickSize ? 'Quick Add' : 'Select Size'}
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Link>

      {/* Card info */}
      <Link href={`/product/${product.slug}`}>
        <div className="flex justify-between items-start">
          <div>
            <p className="font-label text-xs uppercase tracking-widest">
              {product.name}
            </p>
            {product.label && (
              <p className="font-label text-[10px] text-primary/40 uppercase tracking-widest mt-1">
                {product.label}
              </p>
            )}
          </div>
          <span className="font-headline italic text-lg">
            {formatPrice(product.price)}
          </span>
        </div>
      </Link>
    </motion.div>
  );
}

'use client';

import { useState, use, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { getProductBySlug, products } from '@/lib/data';
import { formatPrice } from '@/lib/utils';
import { useCartStore } from '@/store/useCartStore';
import { useUIStore } from '@/store/useUIStore';
import ProductCard from '@/components/ui/ProductCard';
import { motion, AnimatePresence } from 'framer-motion';
import { notFound } from 'next/navigation';

// ─── Trust accordion data ───────────────────────────────────────────────────
const TRUST_ITEMS = [
  {
    id: 'shipping',
    label: 'Free Shipping & Returns',
    icon: 'local_shipping',
    content:
      'Complimentary shipping on all orders. Free returns within 30 days — no questions asked.',
  },
  {
    id: 'size-guide',
    label: 'Size Guide',
    icon: 'straighten',
    content:
      'Our pieces are cut with an intentional oversized silhouette. We recommend sizing down one size for a fitted look, or keeping your true size for the architectural drape.',
  },
  {
    id: 'care',
    label: 'Material & Care',
    icon: 'dry_cleaning',
    content:
      'Dry clean only. Store flat or on a padded hanger. Avoid direct sunlight. Each garment is accompanied by a detailed care card.',
  },
  {
    id: 'origin',
    label: 'Made in Paris',
    icon: 'location_on',
    content:
      'Crafted in our carbon-neutral atelier in the 3rd arrondissement. Every piece is hand-finished by a single artisan from cut to final stitch.',
  },
];

// ─── Accordion item ──────────────────────────────────────────────────────────
function AccordionItem({
  item,
  isOpen,
  onToggle,
}: {
  item: (typeof TRUST_ITEMS)[0];
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border-t border-outline-variant/15">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between py-4 text-left group"
        aria-expanded={isOpen}
      >
        <span className="flex items-center gap-3">
          <span className="material-symbols-outlined text-[18px] text-primary/50 group-hover:text-primary transition-colors">
            {item.icon}
          </span>
          <span className="font-label text-xs uppercase tracking-widest">
            {item.label}
          </span>
        </span>
        <span
          className={`material-symbols-outlined text-[16px] text-primary/40 transition-transform duration-300 ${
            isOpen ? 'rotate-180' : ''
          }`}
        >
          expand_more
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <p className="pb-5 pr-6 font-body text-sm leading-relaxed text-primary/70">
              {item.content}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Lightbox ────────────────────────────────────────────────────────────────
function Lightbox({
  images,
  activeIndex,
  onClose,
  onNavigate,
}: {
  images: string[];
  activeIndex: number;
  onClose: () => void;
  onNavigate: (i: number) => void;
}) {
  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center"
      onClick={onClose}
    >
      {/* Close */}
      <button
        onClick={onClose}
        className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors z-10"
        aria-label="Close lightbox"
      >
        <span className="material-symbols-outlined text-3xl">close</span>
      </button>

      {/* Image */}
      <motion.div
        key={activeIndex}
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.2 }}
        className="relative w-full max-w-2xl aspect-[3/4] mx-8"
        onClick={(e) => e.stopPropagation()}
      >
        <Image
          src={images[activeIndex]}
          alt={`View ${activeIndex + 1}`}
          fill
          className="object-contain"
          sizes="(max-width: 768px) 100vw, 700px"
        />
      </motion.div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div
          className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3"
          onClick={(e) => e.stopPropagation()}
        >
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => onNavigate(i)}
              className={`relative w-12 h-16 overflow-hidden transition-opacity ${
                i === activeIndex ? 'opacity-100 ring-1 ring-white' : 'opacity-40 hover:opacity-70'
              }`}
            >
              <Image src={img} alt={`Thumb ${i + 1}`} fill className="object-cover" sizes="50px" />
            </button>
          ))}
        </div>
      )}

      {/* Arrow navigation */}
      {images.length > 1 && (
        <>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onNavigate((activeIndex - 1 + images.length) % images.length);
            }}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white/60 hover:text-white transition-colors"
            aria-label="Previous image"
          >
            <span className="material-symbols-outlined text-4xl">chevron_left</span>
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onNavigate((activeIndex + 1) % images.length);
            }}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white/60 hover:text-white transition-colors"
            aria-label="Next image"
          >
            <span className="material-symbols-outlined text-4xl">chevron_right</span>
          </button>
        </>
      )}
    </motion.div>
  );
}

// ─── Page ────────────────────────────────────────────────────────────────────
export default function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const product = getProductBySlug(slug);

  const [selectedSize, setSelectedSize] = useState('');
  const [sizeError, setSizeError] = useState(false);
  const [currentImage, setCurrentImage] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<string | null>(null);
  const [cartState, setCartState] = useState<'idle' | 'loading' | 'success'>('idle');
  const [showStickyBar, setShowStickyBar] = useState(false);
  const [recentlyViewed, setRecentlyViewed] = useState<typeof products>([]);

  const addItem = useCartStore((state) => state.addItem);
  const openCartDrawer = useUIStore((state) => state.openCartDrawer);
  const heroRef = useRef<HTMLDivElement>(null);

  if (!product) {
    notFound();
  }

  const images = [product.images.main, product.images.hover];
  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  // Mock scarcity — derive from product id so it's stable
  const stockLeft = (product.id.charCodeAt(product.id.length - 1) % 7) + 2; // 2–8

  // Sticky bar: show after hero scrolls out of view
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setShowStickyBar(!entry.isIntersecting),
      { threshold: 0 }
    );
    if (heroRef.current) observer.observe(heroRef.current);
    return () => observer.disconnect();
  }, []);

  // Recently Viewed — read previous, update list, write back
  useEffect(() => {
    const KEY = 'silence_recently_viewed';
    try {
      const raw = sessionStorage.getItem(KEY);
      const ids: string[] = raw ? JSON.parse(raw) : [];
      // Populate component state with products (excluding current)
      const viewed = ids
        .filter((id) => id !== product!.id)
        .slice(0, 4)
        .map((id) => products.find((p) => p.id === id))
        .filter(Boolean) as typeof products;
      setRecentlyViewed(viewed);
      // Prepend current product, keep max 10
      const updated = [product!.id, ...ids.filter((id) => id !== product!.id)].slice(0, 10);
      sessionStorage.setItem(KEY, JSON.stringify(updated));
    } catch {
      // sessionStorage unavailable (SSR guard)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product!.id]);

  const handleAddToCart = () => {
    if (!selectedSize) {
      setSizeError(true);
      return;
    }
    setSizeError(false);
    setCartState('loading');

    // Simulate brief async (e.g. inventory check)
    setTimeout(() => {
      addItem(product, selectedSize);
      setCartState('success');
      setTimeout(() => {
        setCartState('idle');
        openCartDrawer();
      }, 1500);
    }, 600);
  };

  const toggleAccordion = (id: string) => {
    setOpenAccordion((prev) => (prev === id ? null : id));
  };

  return (
    <>
      {/* Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <Lightbox
            images={images}
            activeIndex={currentImage}
            onClose={() => setLightboxOpen(false)}
            onNavigate={(i) => setCurrentImage(i)}
          />
        )}
      </AnimatePresence>

      <div className="min-h-screen pt-32 pb-32 md:pb-20 bg-surface">
        <div className="max-w-7xl mx-auto px-8">
          {/* Breadcrumb */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-12 flex items-center gap-2 text-xs uppercase tracking-widest text-primary/40"
          >
            <Link href="/" className="hover:text-primary transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/shop" className="hover:text-primary transition-colors">
              Shop
            </Link>
            <span>/</span>
            <span className="text-primary">{product.name}</span>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-32">
            {/* ── Image Gallery ── */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              {/* Scroll sentinel for sticky bar */}
              <div ref={heroRef} />

              <div className="sticky top-32">
                {/* Main image — click to open lightbox */}
                <button
                  onClick={() => setLightboxOpen(true)}
                  className="w-full aspect-[3/4] relative mb-6 overflow-hidden group block cursor-zoom-in"
                  aria-label="View full image"
                >
                  <Image
                    src={images[currentImage]}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                    priority
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />
                  <span className="absolute bottom-4 right-4 material-symbols-outlined text-white/80 text-[20px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 drop-shadow-md">
                    zoom_in
                  </span>
                </button>

                {/* Thumbnails */}
                <div className="flex gap-4">
                  {images.map((img, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImage(index)}
                      className={`relative aspect-[3/4] w-24 overflow-hidden transition-opacity ${
                        currentImage === index
                          ? 'opacity-100 ring-2 ring-primary'
                          : 'opacity-50 hover:opacity-75'
                      }`}
                    >
                      <Image
                        src={img}
                        alt={`${product.name} view ${index + 1}`}
                        fill
                        className="object-cover"
                        sizes="100px"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* ── Product Info ── */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-8"
            >
              {product.label && (
                <span className="font-label text-xs uppercase tracking-ultra-wide text-secondary">
                  {product.label}
                </span>
              )}

              {/* Title + Price */}
              <div>
                <h1 className="font-headline text-5xl italic tracking-tighter mb-4">
                  {product.name}
                </h1>
                <p className="font-headline text-3xl mb-2">
                  {formatPrice(product.price)}
                </p>
                {/* Shipping + Scarcity */}
                <div className="flex items-center gap-4 mt-2">
                  <span className="font-label text-[11px] uppercase tracking-widest text-primary/50">
                    Ships in 3–5 business days
                  </span>
                  {stockLeft <= 5 && (
                    <span className="font-label text-[11px] uppercase tracking-widest text-error">
                      Only {stockLeft} left
                    </span>
                  )}
                </div>
              </div>

              <p className="font-body text-lg leading-relaxed text-primary/80">
                {product.description}
              </p>

              {/* Size Selection */}
              <div>
                <p className="font-label text-xs uppercase tracking-widest mb-4">
                  Select Size
                </p>
                <div className="flex flex-wrap gap-3">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => {
                        setSelectedSize(size);
                        setSizeError(false);
                      }}
                      className={`px-6 py-3 font-label text-xs uppercase tracking-widest transition-all duration-300 ${
                        selectedSize === size
                          ? 'bg-primary text-on-primary'
                          : 'bg-surface border border-outline-variant/20 text-primary hover:border-outline-variant/40'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
                {sizeError && (
                  <p className="mt-3 text-[10px] uppercase tracking-widest text-primary/60">
                    Please select a size
                  </p>
                )}
              </div>

              {/* Add to Cart — with loading / success states */}
              <button
                onClick={handleAddToCart}
                disabled={cartState !== 'idle'}
                className={`w-full px-12 py-5 font-label text-xs uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2 ${
                  cartState === 'success'
                    ? 'bg-tertiary text-on-tertiary'
                    : 'bg-primary text-on-primary hover:bg-primary-fixed'
                } disabled:cursor-not-allowed`}
              >
                {cartState === 'loading' && (
                  <>
                    <span
                      className="inline-block w-3.5 h-3.5 border-2 border-on-primary/30 border-t-on-primary rounded-none animate-spin"
                      aria-hidden
                    />
                    Adding…
                  </>
                )}
                {cartState === 'success' && (
                  <>
                    <span className="material-symbols-outlined text-[16px]">check</span>
                    Added to Cart
                  </>
                )}
                {cartState === 'idle' && 'Add to Cart'}
              </button>

              {/* Trust Accordion */}
              <div className="pt-2">
                {TRUST_ITEMS.map((item) => (
                  <AccordionItem
                    key={item.id}
                    item={item}
                    isOpen={openAccordion === item.id}
                    onToggle={() => toggleAccordion(item.id)}
                  />
                ))}
                <div className="border-t border-outline-variant/15" />
              </div>

              {/* Additional Info */}
              <div className="pt-4 border-t border-outline-variant/15 space-y-6">
                <div>
                  <p className="font-label text-xs uppercase tracking-widest mb-2">
                    Category
                  </p>
                  <p className="text-sm">{product.category}</p>
                </div>
                <div>
                  <p className="font-label text-xs uppercase tracking-widest mb-2">
                    Availability
                  </p>
                  <p className="text-sm">
                    {product.inStock ? 'In Stock' : 'Out of Stock'}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <div>
              <h2 className="font-headline text-4xl italic tracking-tighter mb-12">
                You May Also Like
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                {relatedProducts.map((relatedProduct) => (
                  <ProductCard
                    key={relatedProduct.id}
                    product={relatedProduct}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Recently Viewed */}
          {recentlyViewed.length > 0 && (
            <div className="mt-24">
              <h2 className="font-headline text-4xl italic tracking-tighter mb-12">
                Recently Viewed
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {recentlyViewed.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ── Sticky Mobile Bar ── */}
      <AnimatePresence>
        {showStickyBar && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-surface/95 backdrop-blur-xl border-t border-outline-variant/15 flex items-center gap-4 px-6 py-4"
          >
            <div className="flex-1">
              <p className="font-label text-[10px] uppercase tracking-widest text-primary/50 leading-none mb-1">
                {product.name}
              </p>
              <p className="font-headline text-xl">
                {formatPrice(product.price)}
              </p>
            </div>
            <button
              onClick={handleAddToCart}
              disabled={cartState !== 'idle'}
              className={`px-8 py-4 font-label text-xs uppercase tracking-widest transition-all duration-300 flex items-center gap-2 ${
                cartState === 'success'
                  ? 'bg-tertiary text-on-tertiary'
                  : 'bg-primary text-on-primary hover:bg-primary-fixed'
              } disabled:cursor-not-allowed`}
            >
              {cartState === 'loading' && (
                <span
                  className="inline-block w-3 h-3 border-2 border-on-primary/30 border-t-on-primary rounded-none animate-spin"
                  aria-hidden
                />
              )}
              {cartState === 'success' && (
                <span className="material-symbols-outlined text-[14px]">check</span>
              )}
              {cartState === 'loading' ? 'Adding…' : cartState === 'success' ? 'Added' : 'Add to Cart'}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

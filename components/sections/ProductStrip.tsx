'use client';

import ProductCard from '@/components/ui/ProductCard';
import { products } from '@/lib/data';

export default function ProductStrip() {
  const featuredProducts = products.slice(0, 3);

  return (
    <section className="py-32 bg-surface overflow-hidden">
      <div className="px-8 mb-12 flex justify-between items-end">
        <h2 className="font-headline text-4xl tracking-tighter italic">
          The Silent Edit
        </h2>
        <span className="font-label text-[10px] uppercase tracking-widest text-primary/40">
          Scroll to browse — 01/08
        </span>
      </div>
      <div className="flex overflow-x-auto hide-scrollbar gap-8 px-8 snap-x snap-mandatory">
        {featuredProducts.map((product, index) => (
          <div
            key={product.id}
            className={`min-w-[300px] md:min-w-[450px] snap-start ${
              index === 1 ? 'pt-12' : ''
            }`}
          >
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </section>
  );
}

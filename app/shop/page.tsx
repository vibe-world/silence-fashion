'use client';

import { useState } from 'react';
import ProductCard from '@/components/ui/ProductCard';
import { products } from '@/lib/data';
import { motion } from 'framer-motion';

const categories = ['All', 'Dresses', 'Outerwear', 'Tops', 'Footwear', 'Loungewear'];

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredProducts =
    selectedCategory === 'All'
      ? products
      : products.filter((p) => p.category === selectedCategory);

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
            The Collection
          </h1>
          <p className="font-label text-xs uppercase tracking-widest text-primary/40">
            {filteredProducts.length} Pieces
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-16 pb-8 border-b border-outline-variant/15"
        >
          <div className="flex flex-wrap gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 font-label text-xs uppercase tracking-widest transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface border border-outline-variant/20 text-primary hover:border-outline-variant/40'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}

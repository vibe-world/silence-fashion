'use client';

import { use } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { getCollectionBySlug, getProductsByCollection } from '@/lib/data';
import ProductCard from '@/components/ui/ProductCard';
import { motion } from 'framer-motion';
import { notFound } from 'next/navigation';

export default function CollectionPage({
  params,
}: {
  params: Promise<{ name: string }>;
}) {
  const { name } = use(params);
  const collection = getCollectionBySlug(name);
  const products = getProductsByCollection(name);

  if (!collection) {
    notFound();
  }

  return (
    <div className="min-h-screen pt-32 pb-20 bg-surface">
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
          <Link
            href="/collections"
            className="hover:text-primary transition-colors"
          >
            Collections
          </Link>
          <span>/</span>
          <span className="text-primary">{collection.name}</span>
        </motion.div>

        {/* Hero Section */}
        <div className="mb-32">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <span className="font-label text-xs uppercase tracking-ultra-wide text-secondary">
                {collection.season}
              </span>
              <h1 className="font-headline text-6xl md:text-8xl italic tracking-tighter">
                {collection.name}
              </h1>
              <p className="font-body text-xl leading-relaxed text-primary/80">
                {collection.description}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative aspect-[4/5] overflow-hidden"
            >
              <Image
                src={collection.image}
                alt={collection.name}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </motion.div>
          </div>
        </div>

        {/* Products */}
        <div>
          <div className="mb-12">
            <h2 className="font-headline text-4xl italic tracking-tighter mb-4">
              The Pieces
            </h2>
            <p className="font-label text-xs uppercase tracking-widest text-primary/40">
              {products.length} Items
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

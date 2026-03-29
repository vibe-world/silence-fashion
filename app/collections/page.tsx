'use client';

import Link from 'next/link';
import Image from 'next/image';
import { collections } from '@/lib/data';
import { motion } from 'framer-motion';

export default function CollectionsPage() {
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
            Collections
          </h1>
          <p className="font-body text-lg text-primary/60 max-w-2xl">
            Curated assemblages of quiet luxury. Each collection tells a story
            of craftsmanship, sustainability, and timeless design.
          </p>
        </motion.div>

        {/* Collections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {collections.map((collection, index) => (
            <motion.div
              key={collection.slug}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Link
                href={`/collections/${collection.slug}`}
                className="group block"
              >
                <div className="relative aspect-[4/5] overflow-hidden mb-8">
                  <Image
                    src={collection.image}
                    alt={collection.name}
                    fill
                    className="object-cover transition-transform duration-1000 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-700"></div>
                </div>

                <div className="space-y-4">
                  <div>
                    <span className="font-label text-xs uppercase tracking-ultra-wide text-secondary mb-2 block">
                      {collection.season}
                    </span>
                    <h2 className="font-headline text-4xl italic tracking-tighter">
                      {collection.name}
                    </h2>
                  </div>
                  <p className="font-body text-base leading-relaxed text-primary/60">
                    {collection.description}
                  </p>
                  <div className="flex gap-4 items-center group-hover:gap-6 transition-all duration-500">
                    <div className="h-[1px] w-12 bg-primary group-hover:w-16 transition-all duration-500"></div>
                    <p className="font-label text-xs uppercase tracking-widest">
                      Explore
                    </p>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

'use client';

import Image from 'next/image';
import Link from 'next/link';
import { products } from '@/lib/data';
import { formatPrice } from '@/lib/utils';
import { motion } from 'framer-motion';

export default function AsymmetricGrid() {
  const gridProducts = [
    products.find((p) => p.id === '4'), // Archive piece - large
    products.find((p) => p.id === '5'), // Boots - small
    products.find((p) => p.id === '6'), // Leisure - horizontal
    products.find((p) => p.id === '7'), // Trench - tall
  ].filter(Boolean);

  return (
    <section className="bg-surface py-32 px-8">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-4 items-start">
        {/* Tall Large Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="md:col-span-7 group cursor-pointer"
        >
          <Link href={`/product/${gridProducts[0]?.slug}`}>
            <div className="relative aspect-[4/5] overflow-hidden mb-8">
              <Image
                alt={gridProducts[0]?.name || ''}
                src={gridProducts[0]?.images.main || ''}
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 60vw"
              />
            </div>
            <div className="flex justify-between items-end border-b border-outline-variant/15 pb-4">
              <div className="max-w-sm">
                <h3 className="font-headline text-3xl italic mb-2">
                  {gridProducts[0]?.name}
                </h3>
                <p className="font-label text-xs uppercase tracking-widest text-primary/50">
                  {gridProducts[0]?.description?.substring(0, 60)}...
                </p>
              </div>
              <span className="font-headline text-2xl">
                {formatPrice(gridProducts[0]?.price || 0)}
              </span>
            </div>
          </Link>
        </motion.div>

        {/* Small Floating Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="md:col-span-4 md:col-start-9 md:mt-40 group cursor-pointer"
        >
          <Link href={`/product/${gridProducts[1]?.slug}`}>
            <div className="relative aspect-[1/1] overflow-hidden mb-6 bg-surface-container-low p-12">
              <Image
                alt={gridProducts[1]?.name || ''}
                src={gridProducts[1]?.images.main || ''}
                fill
                className="object-contain mix-blend-multiply transition-transform duration-700 group-hover:rotate-6 group-hover:scale-110"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
            <div>
              <p className="font-label text-xs uppercase tracking-widest">
                {gridProducts[1]?.name}
              </p>
              <p className="font-headline italic text-lg mt-1">
                {formatPrice(gridProducts[1]?.price || 0)}
              </p>
            </div>
          </Link>
        </motion.div>

        {/* Horizontal Medium Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="md:col-span-5 md:mt-24 group cursor-pointer"
        >
          <Link href={`/product/${gridProducts[2]?.slug}`}>
            <div className="relative aspect-[16/9] overflow-hidden mb-6">
              <Image
                alt={gridProducts[2]?.name || ''}
                src={gridProducts[2]?.images.main || ''}
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-110"
                sizes="(max-width: 768px) 100vw, 40vw"
              />
            </div>
            <div>
              <p className="font-label text-xs uppercase tracking-widest">
                {gridProducts[2]?.name}
              </p>
              <p className="font-headline italic text-xl mt-1">
                {formatPrice(gridProducts[2]?.price || 0)}
              </p>
            </div>
          </Link>
        </motion.div>

        {/* Tall Slim Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="md:col-span-5 md:col-start-7 group cursor-pointer md:-mt-20"
        >
          <Link href={`/product/${gridProducts[3]?.slug}`}>
            <div className="relative aspect-[2/3] overflow-hidden mb-6">
              <Image
                alt={gridProducts[3]?.name || ''}
                src={gridProducts[3]?.images.main || ''}
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 40vw"
              />
            </div>
            <div>
              <p className="font-label text-xs uppercase tracking-widest">
                {gridProducts[3]?.name}
              </p>
              <p className="font-headline italic text-xl mt-1">
                {formatPrice(gridProducts[3]?.price || 0)}
              </p>
            </div>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

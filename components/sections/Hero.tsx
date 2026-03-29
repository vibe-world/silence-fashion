'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="flex flex-col md:flex-row h-screen w-full overflow-hidden">
      {/* Left Content */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full md:w-1/2 flex items-center justify-center p-8 md:p-24 bg-surface"
      >
        <div className="max-w-xl">
          <span className="font-label text-xs uppercase tracking-ultra-wide text-secondary mb-8 block">
            Autumn / Winter 2024
          </span>
          <h1 className="font-headline italic font-black text-[min(12vw,48px)] md:text-[7vw] leading-[0.85] tracking-tighter text-primary">
            THE
            <br />
            NEW
            <br />
            AVANT
            <br />
            GARDE
          </h1>
          <Link href="/collections/autumn-winter-2024">
            <div className="mt-12 flex gap-4 items-center group cursor-pointer">
              <div className="h-[1px] w-12 bg-primary group-hover:w-16 transition-all duration-500"></div>
              <p className="font-label text-xs uppercase tracking-widest group-hover:tracking-extra-wide transition-all duration-500">
                Explore Collection
              </p>
            </div>
          </Link>
        </div>
      </motion.div>

      {/* Right Image */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="w-full md:w-1/2 h-full relative group overflow-hidden"
      >
        <Image
          alt="Editorial fashion"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAMKATqRvFffEp4fk_H2VRqqKcMq7V_r8DhnRRqBvDCRBSVUMbdxzVT5n1p9x30UZOe5WJlOa48PZYxtw_O-iUm6PwrbTnrLGwQZT2i-ScvXylKi-6COKDV7BRmDIdXMPbWR8hZHBKT-5_SZj1XeNNAJjC-68TZ9-yWp-TTjaEW3aiTXZjZkB7gVWNb33ROp-7en8YILBN7g_IpRQKwpvMYX92L45isavriJb90NQXPf7r_B1P6vhpCG2dgeGPTF6TnQPXm55NDgTw"
          fill
          className="object-cover transition-transform duration-1000 group-hover:scale-105"
          priority
          sizes="(max-width: 768px) 100vw, 50vw"
        />
        <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-700"></div>
      </motion.div>
    </section>
  );
}

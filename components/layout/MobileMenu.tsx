'use client';

import Link from 'next/link';
import { useUIStore } from '@/store/useUIStore';
import { motion, AnimatePresence } from 'framer-motion';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

const menuLinks = [
  { href: '/shop', label: 'New Arrivals', icon: 'arrow_forward' },
  { href: '/collections', label: 'The Edit', icon: 'auto_awesome' },
  { href: '/collections/autumn-winter-2024', label: 'Runway', icon: 'flare' },
  { href: '/about', label: 'Sustainability', icon: 'eco' },
  { href: '/account', label: 'Profile', icon: 'person' },
];

export default function MobileMenu() {
  const { isMobileMenuOpen, closeMobileMenu } = useUIStore();
  const pathname = usePathname();

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  return (
    <AnimatePresence>
      {isMobileMenuOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[60]"
            onClick={closeMobileMenu}
          />

          {/* Menu Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed inset-y-0 right-0 w-full md:w-[450px] z-[70] bg-white dark:bg-black flex flex-col h-full p-12 justify-between shadow-2xl"
          >
            <div>
              <div className="flex justify-between items-start mb-24">
                <span className="font-headline text-3xl font-bold text-black dark:text-white">
                  SILENCE
                </span>
                <button
                  onClick={closeMobileMenu}
                  className="material-symbols-outlined text-primary dark:text-white hover:opacity-70 transition-opacity"
                  aria-label="Close menu"
                >
                  close
                </button>
              </div>

              <nav className="flex flex-col gap-8">
                {menuLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={closeMobileMenu}
                    className={`font-label tracking-wide uppercase text-sm font-light transition-all duration-700 ease-out flex items-center ${
                      pathname === link.href
                        ? 'text-black dark:text-white font-bold tracking-widest translate-x-4'
                        : 'text-black/40 dark:text-white/40 hover:text-black dark:hover:text-white hover:tracking-widest'
                    }`}
                  >
                    {link.label}{' '}
                    <span className="material-symbols-outlined ml-2 text-[16px]">
                      {link.icon}
                    </span>
                  </Link>
                ))}
              </nav>
            </div>

            <div className="space-y-8">
              <div>
                <p className="font-headline text-xl font-bold text-black dark:text-white">
                  The Silent Curator
                </p>
                <p className="font-label text-[10px] uppercase tracking-widest text-primary/40 mt-1">
                  Edition 04 — Autumn/Winter
                </p>
              </div>
              <Link
                href="/contact"
                onClick={closeMobileMenu}
                className="block w-full bg-primary text-on-primary py-5 font-label text-xs uppercase tracking-widest text-center hover:bg-primary-fixed transition-colors"
              >
                Book Private Viewing
              </Link>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

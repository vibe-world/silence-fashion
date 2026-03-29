'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useUIStore } from '@/store/useUIStore';
import { useCartStore } from '@/store/useCartStore';
import { cn } from '@/lib/utils';
import { AnimatePresence, motion } from 'framer-motion';

const navLinks = [
  { href: '/collections', label: 'Collections' },
  { href: '/shop', label: 'Shop' },
  { href: '/about', label: 'About' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const searchRef = useRef<HTMLInputElement>(null);
  const pathname = usePathname();
  const router = useRouter();
  const { toggleMobileMenu, openCartDrawer } = useUIStore();
  const itemCount = useCartStore((state) => state.getItemCount());

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Auto-focus search input when it opens
  useEffect(() => {
    if (searchOpen) searchRef.current?.focus();
  }, [searchOpen]);

  // Close search on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSearchOpen(false);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  return (
    <header
      className={cn(
        'fixed top-0 w-full z-50 flex justify-between items-center px-8 py-6 transition-all duration-500',
        scrolled
          ? 'bg-surface/95 dark:bg-black/95 backdrop-blur-xl shadow-sm border-b border-outline-variant/5'
          : 'bg-surface/80 dark:bg-black/80 backdrop-blur-xl'
      )}
    >
      <div className="flex items-center gap-12">
        <Link
          href="/"
          className="font-headline font-black tracking-extra-wide text-2xl text-black dark:text-white shrink-0"
        >
          SILENCE
        </Link>
        <nav className="hidden md:flex gap-12">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'font-label tracking-wide uppercase text-xs font-light transition-colors duration-300',
                pathname === link.href
                  ? 'text-black dark:text-white border-b border-black dark:border-white pb-0.5'
                  : 'text-black/60 dark:text-white/60 hover:text-black dark:hover:text-white'
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>

      <div className="flex items-center gap-6">
        {/* Expandable search */}
        <div className="flex items-center gap-2">
          <AnimatePresence>
            {searchOpen && (
              <motion.input
                ref={searchRef}
                key="search-input"
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: 160, opacity: 1 }}
                exit={{ width: 0, opacity: 0 }}
                transition={{ duration: 0.25, ease: 'easeInOut' }}
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && searchQuery.trim()) {
                    setSearchOpen(false);
                    router.push(`/shop?q=${encodeURIComponent(searchQuery)}`);
                  }
                }}
                placeholder="Search…"
                className="bg-transparent border-b border-black/30 dark:border-white/30 focus:border-black dark:focus:border-white outline-none font-label text-xs uppercase tracking-widest text-black dark:text-white placeholder:text-black/30 dark:placeholder:text-white/30 py-0.5 overflow-hidden"
                onBlur={() => setSearchOpen(false)}
              />
            )}
          </AnimatePresence>
          <button
            onClick={() => setSearchOpen((o) => !o)}
            className="hover:opacity-70 transition-opacity duration-300"
            aria-label="Toggle search"
          >
            <span className="material-symbols-outlined text-black dark:text-white">
              {searchOpen ? 'close' : 'search'}
            </span>
          </button>
        </div>

        {/* Cart */}
        <button
          onClick={openCartDrawer}
          className="relative hover:opacity-70 transition-opacity duration-500"
          aria-label="Shopping cart"
        >
          <span className="material-symbols-outlined text-black dark:text-white">
            shopping_bag
          </span>
          {itemCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] font-bold rounded-none w-4 h-4 flex items-center justify-center">
              {itemCount}
            </span>
          )}
        </button>

        {/* Menu */}
        <button
          onClick={toggleMobileMenu}
          className="hover:opacity-70 transition-opacity duration-500"
          aria-label="Menu"
        >
          <span className="material-symbols-outlined text-black dark:text-white">
            menu
          </span>
        </button>
      </div>
    </header>
  );
}

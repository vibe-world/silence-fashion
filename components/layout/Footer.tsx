import Link from 'next/link';

const socialLinks = [
  { name: 'Instagram', href: '#' },
  { name: 'Twitter/X', href: '#' },
  { name: 'Vogue Business', href: '#' },
];

const exploreLinks = [
  { name: 'Press Inquiries', href: '/contact' },
  { name: 'Contact', href: '/contact' },
  { name: 'Stockists', href: '/about' },
];

const legalLinks = [
  { name: 'Privacy Policy', href: '#' },
  { name: 'Terms of Service', href: '#' },
];

export default function Footer() {
  return (
    <footer className="w-full min-h-[614px] flex flex-col justify-end bg-surface-container-low dark:bg-zinc-900 px-8 py-20 gap-24">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
        <div>
          <p className="font-label text-xs uppercase tracking-widest mb-6">
            Social
          </p>
          <div className="flex flex-col gap-2">
            {socialLinks.map((link, index) => (
              <Link
                key={link.name}
                href={link.href}
                className={`text-black/50 dark:text-white/50 text-xs uppercase tracking-widest hover:text-black dark:hover:text-white transition-colors duration-300 ${
                  index === 0 ? 'underline underline-offset-4' : ''
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <p className="font-label text-xs uppercase tracking-widest mb-6">
            Explore
          </p>
          <div className="flex flex-col gap-2">
            {exploreLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-black/50 dark:text-white/50 text-xs uppercase tracking-widest hover:text-black dark:hover:text-white transition-colors duration-300"
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <p className="font-label text-xs uppercase tracking-widest mb-6">
            Legal
          </p>
          <div className="flex flex-col gap-2">
            {legalLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-black/50 dark:text-white/50 text-xs uppercase tracking-widest hover:text-black dark:hover:text-white transition-colors duration-300"
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <p className="font-label text-xs uppercase tracking-widest mb-6">
            Newsletter
          </p>
          <div className="flex border-b border-black dark:border-white pb-2">
            <input
              className="bg-transparent border-none p-0 focus:ring-0 text-xs uppercase tracking-widest w-full placeholder:text-black/30 dark:placeholder:text-white/30"
              placeholder="JOIN THE CIRCLE"
              type="email"
            />
            <button
              className="material-symbols-outlined text-sm"
              aria-label="Subscribe"
            >
              arrow_forward
            </button>
          </div>
        </div>
      </div>

      <div className="w-full">
        <h2 className="font-headline text-[min(12vw,96px)] leading-none uppercase tracking-tighter text-black dark:text-white">
          SILENCE
        </h2>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-[10px] tracking-extra-wide uppercase opacity-40">
        <span>© {new Date().getFullYear()} SILENCE EDITORIAL. ALL RIGHTS RESERVED.</span>
        <span className="hidden md:block">
          BASED IN PARIS / ARCHIVED IN LONDON
        </span>
      </div>
    </footer>
  );
}

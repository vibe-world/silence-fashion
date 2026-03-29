'use client';

import { motion } from 'framer-motion';

export default function AccountPage() {
  return (
    <div className="min-h-screen pt-32 pb-20 bg-surface">
      <div className="max-w-5xl mx-auto px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-20 text-center"
        >
          <h1 className="font-headline text-6xl md:text-8xl italic tracking-tighter mb-8">
            Your Account
          </h1>
          <p className="font-body text-lg text-primary/60 max-w-2xl mx-auto">
            Welcome to your personal SILENCE space. Manage your profile, view
            order history, and access exclusive benefits.
          </p>
        </motion.div>

        {/* Account Sections */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {[
            {
              icon: 'person',
              title: 'Profile',
              description: 'Update your personal information and preferences',
            },
            {
              icon: 'shopping_bag',
              title: 'Order History',
              description: 'View and track your past and current orders',
            },
            {
              icon: 'favorite',
              title: 'Wishlist',
              description: 'Save pieces you love for later',
            },
            {
              icon: 'location_on',
              title: 'Addresses',
              description: 'Manage your saved shipping addresses',
            },
            {
              icon: 'credit_card',
              title: 'Payment Methods',
              description: 'Update your saved payment information',
            },
            {
              icon: 'local_offer',
              title: 'Exclusive Access',
              description: 'View your member benefits and early access',
            },
          ].map((section, index) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="group cursor-pointer bg-surface-container-low p-8 hover:bg-surface-container transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <span className="material-symbols-outlined text-4xl text-primary/60 group-hover:text-primary transition-colors">
                  {section.icon}
                </span>
                <div className="flex-1">
                  <h2 className="font-headline text-2xl italic tracking-tighter mb-2">
                    {section.title}
                  </h2>
                  <p className="font-body text-sm text-primary/60">
                    {section.description}
                  </p>
                </div>
                <span className="material-symbols-outlined text-primary/40 group-hover:text-primary group-hover:translate-x-1 transition-all">
                  arrow_forward
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Member Benefits */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-32 text-center bg-surface-container-low p-16 max-w-4xl mx-auto"
        >
          <span className="font-label text-xs uppercase tracking-ultra-wide text-secondary mb-6 block">
            The Silent Curator
          </span>
          <h2 className="font-headline text-4xl md:text-6xl italic tracking-tighter mb-6">
            Exclusive Membership
          </h2>
          <p className="font-body text-lg text-primary/70 max-w-2xl mx-auto mb-8">
            Join The Silent Curator program for early access to new collections,
            private viewings, and personalized styling services.
          </p>
          <div className="inline-flex items-center gap-4 group cursor-pointer">
            <div className="h-[1px] w-12 bg-primary group-hover:w-16 transition-all duration-500"></div>
            <p className="font-label text-xs uppercase tracking-widest group-hover:tracking-extra-wide transition-all duration-500">
              Learn More
            </p>
          </div>
        </motion.div>

        {/* Note for Demo */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 text-center"
        >
          <p className="font-label text-xs uppercase tracking-widest text-primary/40">
            This is a demo. Account features coming soon.
          </p>
        </motion.div>
      </div>
    </div>
  );
}

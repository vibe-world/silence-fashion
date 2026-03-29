'use client';

import { useState } from 'react';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import { motion } from 'framer-motion';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="min-h-screen pt-32 pb-20 bg-surface">
      <div className="max-w-5xl mx-auto px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <h1 className="font-headline text-6xl md:text-8xl italic tracking-tighter mb-4">
            Get in Touch
          </h1>
          <p className="font-body text-xl text-primary/60 max-w-2xl">
            Whether you have a question about our collections, sustainability
            practices, or wish to arrange a private viewing, we&apos;re here to
            help.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input label="First Name" required />
                <Input label="Last Name" required />
              </div>

              <Input label="Email Address" type="email" required />
              <Input label="Phone Number" type="tel" />

              <div>
                <label className="font-label text-xs uppercase tracking-widest mb-2 block text-primary">
                  Message
                </label>
                <textarea
                  className="w-full bg-transparent border-b border-outline p-0 pb-2 focus:ring-0 focus:border-primary text-sm tracking-wide transition-colors resize-none"
                  rows={6}
                  required
                />
              </div>

              <Button type="submit" variant="primary">
                {submitted ? 'Message Sent!' : 'Send Message'}
              </Button>
            </form>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-12"
          >
            <div>
              <h2 className="font-headline text-3xl italic tracking-tighter mb-8">
                Contact Information
              </h2>

              <div className="space-y-6">
                <div>
                  <p className="font-label text-xs uppercase tracking-widest mb-2 text-secondary">
                    Email
                  </p>
                  <a
                    href="mailto:hello@silence.com"
                    className="font-body text-lg hover:opacity-70 transition-opacity"
                  >
                    hello@silence.com
                  </a>
                </div>

                <div>
                  <p className="font-label text-xs uppercase tracking-widest mb-2 text-secondary">
                    Phone
                  </p>
                  <a
                    href="tel:+33142608080"
                    className="font-body text-lg hover:opacity-70 transition-opacity"
                  >
                    +33 1 42 60 80 80
                  </a>
                </div>

                <div>
                  <p className="font-label text-xs uppercase tracking-widest mb-2 text-secondary">
                    Atelier
                  </p>
                  <address className="font-body text-lg not-italic">
                    12 Rue de la Paix
                    <br />
                    75002 Paris, France
                  </address>
                </div>
              </div>
            </div>

            <div className="pt-8 border-t border-outline-variant/15">
              <h3 className="font-headline text-2xl italic tracking-tighter mb-6">
                Opening Hours
              </h3>
              <div className="space-y-3 font-body text-base text-primary/70">
                <div className="flex justify-between">
                  <span>Monday - Friday</span>
                  <span>10:00 - 19:00</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday</span>
                  <span>11:00 - 18:00</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span>By Appointment</span>
                </div>
              </div>
            </div>

            <div className="pt-8 border-t border-outline-variant/15">
              <h3 className="font-headline text-2xl italic tracking-tighter mb-4">
                Private Viewings
              </h3>
              <p className="font-body text-base text-primary/70 mb-6">
                Experience our collections in an intimate, one-on-one setting.
                Book a private viewing with our style consultants.
              </p>
              <Button variant="secondary">Book a Viewing</Button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

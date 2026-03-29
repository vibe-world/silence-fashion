'use client';

import Image from 'next/image';
import Button from '@/components/ui/Button';
import { motion } from 'framer-motion';

export default function EditorialBlock() {
  return (
    <section className="bg-surface-container-low py-40 px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="w-full md:w-1/2 space-y-12 order-2 md:order-1"
        >
          <span className="font-label text-xs uppercase tracking-ultra-wide text-secondary">
            The Conscience
          </span>
          <h2 className="font-headline text-[8vw] md:text-[4vw] leading-none tracking-tighter">
            SUSTAINABILITY AS AN ART FORM.
          </h2>
          <p className="font-body text-lg md:text-xl leading-relaxed text-primary/80 font-light max-w-lg">
            At SILENCE, we believe that true luxury requires time. Each piece
            is crafted in our carbon-neutral atelier, using regenerative
            materials that honor the earth as much as the wearer. We don&apos;t just
            create garments; we curate a legacy of responsible beauty.
          </p>
          <Button variant="primary">View Sustainability Report</Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="w-full md:w-1/3 order-1 md:order-2"
        >
          <div className="relative">
            <Image
              alt="Sustainability Detail"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuC4oyM8s8fCmgDRyNTcBOg-P1gqRJVjopEATEHscsc2QcAlwxEANflaSy4F9CHX7IpB6bPMcfbanRZvL3UvgPMc6ET-FdV0lIN5HLtiH345FEhFRWoGsfkGoFAX-asPofpzjfVsY9dSKQAnIX3c1qveWaP-GvCpKJ5fVMaWCzJSaJ89mD_sN__xjoob6sDhl-ZvR3Mdj3gKXo0mb2eTTg8Oa7pf3CC8gUMy0MdQlpR1txoz_ncYDQRRuW4Rb_QuOdpRz0OYbSFxkQg"
              width={500}
              height={700}
              className="w-full grayscale brightness-90"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
            <div className="absolute -bottom-8 -left-8 bg-surface p-6 shadow-2xl shadow-black/5 hidden md:block">
              <p className="font-label text-[10px] uppercase tracking-tighter leading-tight max-w-[150px]">
                REGENERATIVE WOOL FROM THE SCOTTISH HIGHLANDS. TRACEABLE FROM
                SOURCE TO STITCH.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

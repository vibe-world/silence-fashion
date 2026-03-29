'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-32 pb-20 bg-surface">
      <div className="max-w-5xl mx-auto px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-32 text-center"
        >
          <span className="font-label text-xs uppercase tracking-ultra-wide text-secondary mb-8 block">
            Our Story
          </span>
          <h1 className="font-headline text-6xl md:text-9xl italic tracking-tighter">
            SILENCE
          </h1>
        </motion.div>

        {/* Philosophy Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-32 space-y-8"
        >
          <h2 className="font-headline text-5xl italic tracking-tighter">
            The Philosophy
          </h2>
          <div className="space-y-6 font-body text-xl leading-relaxed text-primary/80">
            <p>
              In a world saturated with noise, SILENCE offers a reprieve. We
              believe that true luxury doesn&apos;t announce itself—it whispers.
              Each piece in our collection is designed to speak volumes through
              restraint, craftsmanship, and timeless elegance.
            </p>
            <p>
              Founded in 2020, SILENCE emerged from a simple question: What if
              fashion could be both beautiful and responsible? Our answer lies
              in meticulous design, sustainable practices, and an unwavering
              commitment to quality that transcends trends.
            </p>
          </div>
        </motion.div>

        {/* Image Break */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-32 aspect-[16/9] relative overflow-hidden"
        >
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuC4oyM8s8fCmgDRyNTcBOg-P1gqRJVjopEATEHscsc2QcAlwxEANflaSy4F9CHX7IpB6bPMcfbanRZvL3UvgPMc6ET-FdV0lIN5HLtiH345FEhFRWoGsfkGoFAX-asPofpzjfVsY9dSKQAnIX3c1qveWaP-GvCpKJ5fVMaWCzJSaJ89mD_sN__xjoob6sDhl-ZvR3Mdj3gKXo0mb2eTTg8Oa7pf3CC8gUMy0MdQlpR1txoz_ncYDQRRuW4Rb_QuOdpRz0OYbSFxkQg"
            alt="Our atelier"
            fill
            className="object-cover grayscale"
            sizes="(max-width: 1200px) 100vw, 1200px"
          />
        </motion.div>

        {/* Craftsmanship Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-32 space-y-8"
        >
          <h2 className="font-headline text-5xl italic tracking-tighter">
            Craftsmanship
          </h2>
          <div className="space-y-6 font-body text-xl leading-relaxed text-primary/80">
            <p>
              Every SILENCE garment is born in our carbon-neutral atelier in
              Paris, where master artisans employ techniques passed down through
              generations. We source only regenerative materials—organic wool
              from the Scottish Highlands, silk from ethical farms in Italy, and
              linen from Belgian fields.
            </p>
            <p>
              Each piece undergoes rigorous quality control and is finished by
              hand. We produce in small batches, ensuring that every garment
              receives the attention it deserves. This isn&apos;t just
              fashion—it&apos;s wearable art with a conscience.
            </p>
          </div>
        </motion.div>

        {/* Values Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-32"
        >
          <h2 className="font-headline text-5xl italic tracking-tighter mb-16">
            Our Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                title: 'Sustainability',
                description:
                  'Carbon-neutral production, regenerative materials, and a commitment to protecting our planet for future generations.',
              },
              {
                title: 'Timelessness',
                description:
                  'We don&apos;t follow trends. We create pieces designed to be cherished for decades, not seasons.',
              },
              {
                title: 'Transparency',
                description:
                  'From source to stitch, every SILENCE garment is traceable. You deserve to know the story behind what you wear.',
              },
            ].map((value, index) => (
              <div key={index} className="space-y-4">
                <h3 className="font-headline text-2xl italic">
                  {value.title}
                </h3>
                <p className="font-body text-base leading-relaxed text-primary/70">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Closing Statement */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-8 py-20 border-t border-outline-variant/15"
        >
          <p className="font-headline text-3xl italic tracking-tighter max-w-3xl mx-auto">
            "In the quiet spaces between fast fashion and fleeting trends, we
            find our voice."
          </p>
          <p className="font-label text-xs uppercase tracking-ultra-wide text-secondary">
            — The SILENCE Team
          </p>
        </motion.div>
      </div>
    </div>
  );
}

import React from 'react';
import { motion } from 'motion/react';
import { PARTNERS } from '../data/courses';
import { getOptimizedImageUrl } from '../utils/imageOptimizer';

export default function Partners() {
  // Duplicate partner list for a seamless continuous scrolling effect (exactly 2x for translateX(-50%))
  const extendedPartners = [...PARTNERS, ...PARTNERS];

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-120px' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="py-10 bg-slate-50 border-y border-border-subtle overflow-hidden"
    >
      <div className="max-w-7xl mx-auto text-center mb-6">
        <p className="font-sans text-xs font-bold uppercase tracking-[0.25em] text-on-surface-variant">
          Trusted Marketplace Careers
        </p>
      </div>

      <div className="relative overflow-hidden w-full max-w-7xl mx-auto mask-edges pause-on-hover">
        <div className="flex w-max animate-marquee items-center gap-16 px-8">
          {extendedPartners.map((partner, index) => (
            <motion.img
              key={`${partner.name}-${index}`}
              alt={partner.name}
              className="object-contain mix-blend-multiply opacity-100 transition-all h-12 w-auto duration-300"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.98 }}
              src={getOptimizedImageUrl(partner.img, { width: 150 })}
              referrerPolicy="no-referrer"
              loading="lazy"
              decoding="async"
              transition={{ type: 'spring', stiffness: 260, damping: 18 }}
            />
          ))}
        </div>
      </div>
    </motion.section>
  );
}

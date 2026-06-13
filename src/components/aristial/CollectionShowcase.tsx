'use client';

import { motion } from 'framer-motion';
import { useRef } from 'react';
import { perfumes, Perfume } from '@/lib/perfume-data';
import ProductCard from './ProductCard';

interface CollectionShowcaseProps {
  onViewDetails: (perfume: Perfume) => void;
}

export default function CollectionShowcase({ onViewDetails }: CollectionShowcaseProps) {
  const sectionRef = useRef<HTMLDivElement>(null);

  return (
    <section id="collection" ref={sectionRef} className="relative py-32 overflow-hidden">
      {/* Section Header */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-center"
        >
          <p className="text-[11px] tracking-luxury text-gold/60 mb-4 font-medium">
            The Signature Collection
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-pearl font-light mb-6">
            Masterpieces of
            <br />
            <span className="text-gold-gradient italic">Scent & Soul</span>
          </h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '120px' }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.3 }}
            className="h-[1px] bg-gradient-to-r from-transparent via-gold/40 to-transparent mx-auto mb-6"
          />
          <p className="text-sm text-platinum/40 max-w-lg mx-auto font-light leading-relaxed">
            Six extraordinary fragrances, each a world unto itself. Crafted from the rarest ingredients
            on earth, designed for those who refuse the ordinary.
          </p>
        </motion.div>
      </div>

      {/* Magazine Grid */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {perfumes.map((perfume, index) => (
            <ProductCard
              key={perfume.id}
              perfume={perfume}
              index={index}
              onViewDetails={onViewDetails}
            />
          ))}
        </div>
      </div>

      {/* Decorative */}
      <div className="section-divider mt-32" />
    </section>
  );
}
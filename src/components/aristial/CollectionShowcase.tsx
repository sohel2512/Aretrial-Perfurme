'use client';

import { motion } from 'framer-motion';
import { useRef } from 'react';
import { Perfume, perfumes as fallbackPerfumes } from '@/lib/perfume-data';
import ProductCard from './ProductCard';

interface CollectionShowcaseProps {
  products: Perfume[];
  loading?: boolean;
  onViewDetails: (perfume: Perfume) => void;
}

export default function CollectionShowcase({ products, loading, onViewDetails }: CollectionShowcaseProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const displayProducts = products.length > 0 ? products : fallbackPerfumes;

  return (
    <section id="collection" ref={sectionRef} className="relative py-16 sm:py-24 lg:py-32 overflow-hidden">
      {/* Section Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 sm:mb-16">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-center"
        >
          <p className="text-[10px] sm:text-[11px] tracking-luxury text-gold/60 mb-3 sm:mb-4 font-medium">
            The Signature Collection
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-pearl font-light mb-4 sm:mb-6">
            Masterpieces of{' '}
            <span className="text-gold-gradient italic">Scent &amp; Soul</span>
          </h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '100px' }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.3 }}
            className="h-[1px] bg-gradient-to-r from-transparent via-gold/40 to-transparent mx-auto mb-4 sm:mb-6"
          />
          <p className="text-xs sm:text-sm text-platinum/40 max-w-lg mx-auto font-light leading-relaxed px-4">
            Six extraordinary fragrances, each a world unto itself. Crafted from the rarest ingredients
            on earth, designed for those who refuse the ordinary.
          </p>
        </motion.div>
      </div>

      {/* Magazine Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-5 auto-rows-auto">
          {displayProducts.map((perfume, index) => (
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
      <div className="section-divider mt-16 sm:mt-24 lg:mt-32" />
    </section>
  );
}
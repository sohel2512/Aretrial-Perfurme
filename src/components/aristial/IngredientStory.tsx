'use client';

import { motion } from 'framer-motion';
import { ingredients as fallbackIngredients } from '@/lib/perfume-data';
import { useRef, useState } from 'react';

interface Ingredient {
  name: string;
  image: string;
  description: string;
  origin: string;
  note: 'top' | 'heart' | 'base';
}

interface IngredientStoryProps {
  ingredients?: Ingredient[];
}

export default function IngredientStory({ ingredients: propIngredients }: IngredientStoryProps) {
  const ingredients = propIngredients && propIngredients.length > 0 ? propIngredients : fallbackIngredients;
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  return (
    <section id="ingredients" ref={sectionRef} className="relative py-16 sm:py-24 lg:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-center mb-10 sm:mb-16 lg:mb-20"
        >
          <p className="text-[10px] sm:text-[11px] tracking-luxury text-gold/60 mb-3 sm:mb-4 font-medium">
            Sourced From The World
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-pearl font-light mb-4 sm:mb-6">
            The Finest{' '}
            <span className="text-gold-gradient italic">Raw Ingredients</span>
          </h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '100px' }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.3 }}
            className="h-[1px] bg-gradient-to-r from-transparent via-gold/40 to-transparent mx-auto mb-4 sm:mb-6"
          />
          <p className="text-xs sm:text-sm text-platinum/40 max-w-md mx-auto font-light leading-relaxed px-4">
            From the forests of Laos to the rose fields of Grasse, we travel the world
            to source ingredients that define true luxury.
          </p>
        </motion.div>

        {/* Ingredient Cards - Horizontal Scroll */}
        <div
          className="flex gap-4 sm:gap-5 lg:gap-6 overflow-x-auto pb-6 sm:pb-8 snap-x snap-mandatory px-0 sm:px-2 -mx-4 sm:mx-0"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none', WebkitOverflowScrolling: 'touch' }}
        >
          {ingredients.map((ingredient, index) => (
            <motion.div
              key={ingredient.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.12 }}
              onMouseEnter={() => setActiveIndex(index)}
              onMouseLeave={() => setActiveIndex(null)}
              className="group relative flex-shrink-0 w-[260px] sm:w-[300px] md:w-[340px] lg:w-[360px] snap-start cursor-pointer first:ml-4 sm:first:ml-0 last:mr-4 sm:last:mr-0"
            >
              <div
                className={`relative overflow-hidden border transition-all duration-700 h-full ${
                  activeIndex === index
                    ? 'border-gold/30 gold-glow'
                    : 'border-gold/5'
                }`}
              >
                {/* Image */}
                <div className="aspect-[4/3] overflow-hidden">
                  <motion.img
                    src={ingredient.image}
                    alt={ingredient.name}
                    className="w-full h-full object-cover transition-transform duration-700"
                    style={{ transform: activeIndex === index ? 'scale(1.08)' : 'scale(1)' }}
                    loading="lazy"
                    draggable={false}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/50 to-transparent" />
                </div>

                {/* Content */}
                <div className="p-4 sm:p-5 md:p-6">
                  <div className="transition-all duration-500">
                    <p className="text-[8px] sm:text-[9px] tracking-luxury text-gold/60 mb-1 font-medium">
                      {ingredient.origin}
                    </p>
                    <h3 className="font-serif text-2xl sm:text-3xl text-pearl font-light mb-2">
                      {ingredient.name}
                    </h3>
                    <motion.div
                      animate={{ width: activeIndex === index ? '36px' : '0' }}
                      className="h-[1px] bg-gold/50 mb-2 sm:mb-3"
                    />
                    <motion.p
                      animate={{
                        opacity: activeIndex === index ? 1 : 0,
                        height: activeIndex === index ? 'auto' : '0',
                        marginBottom: activeIndex === index ? '12px' : '0',
                      }}
                      transition={{ duration: 0.4, delay: 0.1 }}
                      className="text-[11px] sm:text-[12px] text-platinum/50 font-light leading-relaxed overflow-hidden"
                    >
                      {ingredient.description}
                    </motion.p>
                    <motion.div
                      animate={{ opacity: activeIndex === index ? 1 : 0 }}
                      transition={{ duration: 0.3, delay: 0.2 }}
                    >
                      <span
                        className={`text-[8px] sm:text-[9px] tracking-luxury px-2 sm:px-3 py-0.5 sm:py-1 border font-medium inline-block ${
                          ingredient.note === 'top'
                            ? 'text-green-400/80 border-green-400/20 bg-green-400/5'
                            : ingredient.note === 'heart'
                            ? 'text-rose-400/80 border-rose-400/20 bg-rose-400/5'
                            : 'text-gold/80 border-gold/20 bg-gold/5'
                        }`}
                      >
                        {ingredient.note.toUpperCase()} NOTE
                      </span>
                    </motion.div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Scroll hint for touch devices */}
        <div className="flex justify-center mt-4 sm:mt-6 lg:hidden">
          <motion.div
            animate={{ x: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex items-center gap-2 text-platinum/20"
          >
            <div className="w-6 h-[1px] bg-platinum/20" />
            <span className="text-[9px] tracking-wide">SWIPE</span>
            <div className="w-6 h-[1px] bg-platinum/20" />
          </motion.div>
        </div>
      </div>

      <div className="section-divider mt-16 sm:mt-24 lg:mt-32" />
    </section>
  );
}
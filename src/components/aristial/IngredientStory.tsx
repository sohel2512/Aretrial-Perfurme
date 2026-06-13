'use client';

import { motion } from 'framer-motion';
import { ingredients } from '@/lib/perfume-data';
import { useRef, useState } from 'react';

export default function IngredientStory() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  return (
    <section id="ingredients" ref={sectionRef} className="relative py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-center mb-20"
        >
          <p className="text-[11px] tracking-luxury text-gold/60 mb-4 font-medium">
            Sourced From The World
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-pearl font-light mb-6">
            The Finest
            <br />
            <span className="text-gold-gradient italic">Raw Ingredients</span>
          </h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '120px' }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.3 }}
            className="h-[1px] bg-gradient-to-r from-transparent via-gold/40 to-transparent mx-auto mb-6"
          />
          <p className="text-sm text-platinum/40 max-w-lg mx-auto font-light leading-relaxed">
            From the forests of Laos to the rose fields of Grasse, we travel the world
            to source ingredients that define true luxury.
          </p>
        </motion.div>

        {/* Ingredient Cards - Horizontal Scroll */}
        <div className="flex gap-6 overflow-x-auto pb-8 snap-x snap-mandatory scrollbar-hide"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {ingredients.map((ingredient, index) => (
            <motion.div
              key={ingredient.name}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.15 }}
              onMouseEnter={() => setActiveIndex(index)}
              onMouseLeave={() => setActiveIndex(null)}
              className="group relative flex-shrink-0 w-[300px] sm:w-[350px] snap-center cursor-pointer"
            >
              <div className={`relative overflow-hidden border transition-all duration-700 ${
                activeIndex === index
                  ? 'border-gold/30 gold-glow'
                  : 'border-gold/5'
              }`}>
                {/* Image */}
                <div className="aspect-[4/3] overflow-hidden">
                  <motion.img
                    src={ingredient.image}
                    alt={ingredient.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                    animate={{
                      scale: activeIndex === index ? 1.05 : 1,
                    }}
                    transition={{ duration: 0.7 }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/40 to-transparent" />
                </div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className={`transition-all duration-500 ${
                    activeIndex === index ? 'translate-y-0' : 'translate-y-4'
                  }`}>
                    <p className="text-[9px] tracking-luxury text-gold/60 mb-1 font-medium">
                      {ingredient.origin}
                    </p>
                    <h3 className="font-serif text-3xl text-pearl font-light mb-2">
                      {ingredient.name}
                    </h3>
                    <motion.div
                      animate={{ width: activeIndex === index ? '40px' : '0' }}
                      className="h-[1px] bg-gold/50 mb-3"
                    />
                    <motion.p
                      animate={{
                        opacity: activeIndex === index ? 1 : 0,
                        y: activeIndex === index ? 0 : 10,
                      }}
                      transition={{ duration: 0.4, delay: 0.1 }}
                      className="text-[12px] text-platinum/50 font-light leading-relaxed"
                    >
                      {ingredient.description}
                    </motion.p>
                    <motion.div
                      animate={{
                        opacity: activeIndex === index ? 1 : 0,
                      }}
                      className="mt-3"
                    >
                      <span className={`text-[9px] tracking-luxury px-3 py-1 border font-medium ${
                        ingredient.note === 'top'
                          ? 'text-green-400/80 border-green-400/20 bg-green-400/5'
                          : ingredient.note === 'heart'
                          ? 'text-rose-400/80 border-rose-400/20 bg-rose-400/5'
                          : 'text-gold/80 border-gold/20 bg-gold/5'
                      }`}>
                        {ingredient.note.toUpperCase()} NOTE
                      </span>
                    </motion.div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Scroll hint for mobile */}
        <div className="flex justify-center mt-6 md:hidden">
          <motion.div
            animate={{ x: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex items-center gap-2 text-platinum/20"
          >
            <div className="w-8 h-[1px] bg-platinum/20" />
            <span className="text-[9px] tracking-wide">SWIPE</span>
            <div className="w-8 h-[1px] bg-platinum/20" />
          </motion.div>
        </div>
      </div>

      <div className="section-divider mt-32" />
    </section>
  );
}
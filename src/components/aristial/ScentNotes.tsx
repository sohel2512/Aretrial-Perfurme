'use client';

import { motion } from 'framer-motion';
import { useRef, useState } from 'react';

interface NoteLayerProps {
  title: string;
  subtitle: string;
  notes: string[];
  width: string;
  delay: number;
}

function NoteLayer({ title, subtitle, notes, width, delay }: NoteLayerProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative"
    >
      <div
        className={`mx-auto transition-all duration-700 border border-gold/10 relative overflow-hidden ${
          isHovered ? 'border-gold/30 gold-glow' : ''
        }`}
        style={{ width, maxWidth: '100%' }}
      >
        <div
          className={`p-5 sm:p-6 md:p-8 transition-all duration-500 ${
            isHovered ? 'bg-charcoal/80' : 'bg-charcoal/40'
          }`}
        >
          <div className="text-center">
            <p className="text-[8px] sm:text-[9px] tracking-luxury text-gold/60 mb-1.5 sm:mb-2 font-medium">
              {subtitle}
            </p>
            <h3 className="font-serif text-xl sm:text-2xl md:text-3xl text-pearl font-light mb-3 sm:mb-4">
              {title}
            </h3>
            <motion.div
              animate={{ width: isHovered ? '50px' : '24px' }}
              className="h-[1px] bg-gold/30 mx-auto mb-3 sm:mb-4"
            />
            <motion.div
              animate={{ opacity: isHovered ? 1 : 0.6, y: isHovered ? 0 : 4 }}
              transition={{ duration: 0.4 }}
              className="flex flex-wrap justify-center gap-1.5 sm:gap-2 md:gap-3"
            >
              {notes.map((note) => (
                <span
                  key={note}
                  className={`text-[10px] sm:text-[11px] tracking-wide font-light transition-all duration-500 ${
                    isHovered
                      ? 'text-gold bg-gold/10 px-2 sm:px-3 py-0.5 sm:py-1 border border-gold/20'
                      : 'text-platinum/50'
                  }`}
                >
                  {note}
                </span>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Connecting line */}
        <div className="absolute -bottom-5 sm:-bottom-6 left-1/2 -translate-x-1/2 w-[1px] h-5 sm:h-6 bg-gradient-to-b from-gold/20 to-transparent" />
      </div>
    </motion.div>
  );
}

export default function ScentNotes() {
  const containerRef = useRef<HTMLDivElement>(null);

  const topNotes = ['Bergamot', 'Saffron', 'Pink Pepper', 'Black Pepper', 'Aldehydes', 'Ginger'];
  const heartNotes = ['Damask Rose', 'Oud', 'Jasmine Sambac', 'Peony', 'Incense', 'Papyrus'];
  const baseNotes = ['Amber', 'Musk', 'Vanilla', 'Sandalwood', 'Patchouli', 'Leather'];

  return (
    <section id="notes" ref={containerRef} className="relative py-16 sm:py-24 lg:py-32 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] sm:w-[600px] h-[400px] sm:h-[600px] bg-gold/[0.02] rounded-full blur-[100px] sm:blur-[120px]" />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-center mb-12 sm:mb-16 lg:mb-20"
        >
          <p className="text-[10px] sm:text-[11px] tracking-luxury text-gold/60 mb-3 sm:mb-4 font-medium">
            The Architecture of Scent
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-pearl font-light mb-4 sm:mb-6">
            The Fragrance{' '}
            <span className="text-gold-gradient italic">Pyramid</span>
          </h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '100px' }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.3 }}
            className="h-[1px] bg-gradient-to-r from-transparent via-gold/40 to-transparent mx-auto"
          />
        </motion.div>

        {/* Pyramid Visualization - responsive widths */}
        <div className="space-y-5 sm:space-y-6 md:space-y-8">
          <div className="flex justify-center">
            <NoteLayer
              title="Top Notes"
              subtitle="The Opening"
              notes={topNotes}
              width="100%"
              delay={0.2}
            />
          </div>
          <div className="flex justify-center max-w-[90%] sm:max-w-[85%] md:max-w-none mx-auto">
            <NoteLayer
              title="Heart Notes"
              subtitle="The Soul"
              notes={heartNotes}
              width="100%"
              delay={0.4}
            />
          </div>
          <div className="flex justify-center max-w-[95%] sm:max-w-[92%] md:max-w-none mx-auto">
            <NoteLayer
              title="Base Notes"
              subtitle="The Memory"
              notes={baseNotes}
              width="100%"
              delay={0.6}
            />
          </div>
        </div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.8 }}
          className="text-center text-xs sm:text-sm text-platinum/30 font-light mt-10 sm:mt-16 max-w-sm sm:max-w-md mx-auto leading-relaxed px-4"
        >
          Every ARISTIAL fragrance is built on this ancient architecture —
          the top notes announce, the heart reveals, and the base endures.
          Hover to explore each layer.
        </motion.p>
      </div>

      <div className="section-divider mt-16 sm:mt-24 lg:mt-32" />
    </section>
  );
}
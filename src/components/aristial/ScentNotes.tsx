'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';

interface NoteLayerProps {
  title: string;
  subtitle: string;
  notes: string[];
  y: number;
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
      className="relative group"
    >
      <div
        className={`mx-auto transition-all duration-700 border border-gold/10 relative overflow-hidden ${
          isHovered ? 'border-gold/30 gold-glow' : ''
        }`}
        style={{ width, maxWidth: '100%' }}
      >
        {/* Background */}
        <div className={`p-6 sm:p-8 transition-all duration-500 ${
          isHovered ? 'bg-charcoal/80' : 'bg-charcoal/40'
        }`}>
          <div className="text-center">
            <p className="text-[9px] tracking-luxury text-gold/60 mb-2 font-medium">
              {subtitle}
            </p>
            <h3 className="font-serif text-2xl sm:text-3xl text-pearl font-light mb-4">
              {title}
            </h3>
            <motion.div
              animate={{ width: isHovered ? '60px' : '30px' }}
              className="h-[1px] bg-gold/30 mx-auto mb-4"
            />
            <motion.div
              animate={{ opacity: isHovered ? 1 : 0.6, y: isHovered ? 0 : 5 }}
              transition={{ duration: 0.4 }}
              className="flex flex-wrap justify-center gap-3"
            >
              {notes.map((note) => (
                <span
                  key={note}
                  className={`text-[11px] tracking-wide font-light transition-all duration-500 ${
                    isHovered
                      ? 'text-gold bg-gold/10 px-3 py-1 border border-gold/20'
                      : 'text-platinum/50'
                  }`}
                >
                  {note}
                </span>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Connecting line to layer below */}
        <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-[1px] h-6 bg-gradient-to-b from-gold/20 to-transparent" />
      </div>
    </motion.div>
  );
}

export default function ScentNotes() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const rotateY = useTransform(scrollYProgress, [0, 1], [5, -5]);

  const topNotes = ['Bergamot', 'Saffron', 'Pink Pepper', 'Black Pepper', 'Aldehydes', 'Ginger'];
  const heartNotes = ['Damask Rose', 'Oud', 'Jasmine Sambac', 'Peony', 'Incense', 'Papyrus'];
  const baseNotes = ['Amber', 'Musk', 'Vanilla', 'Sandalwood', 'Patchouli', 'Leather'];

  return (
    <section id="notes" ref={containerRef} className="relative py-32 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gold/[0.02] rounded-full blur-[120px]" />
      </div>

      <div className="relative max-w-4xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-center mb-20"
        >
          <p className="text-[11px] tracking-luxury text-gold/60 mb-4 font-medium">
            The Architecture of Scent
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-pearl font-light mb-6">
            The Fragrance
            <br />
            <span className="text-gold-gradient italic">Pyramid</span>
          </h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '120px' }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.3 }}
            className="h-[1px] bg-gradient-to-r from-transparent via-gold/40 to-transparent mx-auto"
          />
        </motion.div>

        {/* Pyramid Visualization */}
        <motion.div style={{ rotateY }} className="space-y-8">
          {/* Top Notes - Smallest */}
          <div className="flex justify-center">
            <NoteLayer
              title="Top Notes"
              subtitle="The Opening"
              notes={topNotes}
              y={0}
              width="280px"
              delay={0.2}
            />
          </div>

          {/* Middle/Heart Notes - Medium */}
          <div className="flex justify-center">
            <NoteLayer
              title="Heart Notes"
              subtitle="The Soul"
              notes={heartNotes}
              y={0}
              width="400px"
              delay={0.4}
            />
          </div>

          {/* Base Notes - Widest */}
          <div className="flex justify-center">
            <NoteLayer
              title="Base Notes"
              subtitle="The Memory"
              notes={baseNotes}
              y={0}
              width="520px"
              delay={0.6}
            />
          </div>
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.8 }}
          className="text-center text-sm text-platinum/30 font-light mt-16 max-w-md mx-auto leading-relaxed"
        >
          Every ARISTIAL fragrance is built on this ancient architecture —
          the top notes announce, the heart reveals, and the base endures.
          Hover to explore each layer.
        </motion.p>
      </div>

      <div className="section-divider mt-32" />
    </section>
  );
}
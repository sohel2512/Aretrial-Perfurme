'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import dynamic from 'next/dynamic';
import { ArrowDown } from 'lucide-react';

const PerfumeBottle3D = dynamic(() => import('./PerfumeBottle3D'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center">
      <div className="w-14 h-14 rounded-full border border-gold/30 border-t-gold animate-spin" />
    </div>
  ),
});

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.6], [0, 80]);
  const scale = useTransform(scrollYProgress, [0, 0.6], [1, 0.97]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <motion.div style={{ y }} className="absolute inset-0">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
            style={{ backgroundImage: "url('/images/hero-bg.png')" }}
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian/80 via-obsidian/50 to-obsidian" />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian/50 via-transparent to-obsidian/50" />
      </div>

      {/* Content */}
      <motion.div
        style={{ opacity, scale }}
        className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center pt-24 sm:pt-28 lg:pt-20 pb-12"
      >
        {/* Text Content */}
        <div className="text-center lg:text-left order-2 lg:order-1 flex flex-col items-center lg:items-start">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <p className="text-[10px] sm:text-[11px] tracking-luxury text-gold/80 mb-4 sm:mb-6 font-medium">
              Luxury Fragrance House
            </p>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.5 }}
            className="font-serif text-[2rem] sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-light text-pearl leading-[1.1] mb-4 sm:mb-6 text-center lg:text-left"
          >
            Crafted For Those Who
            <br />
            <span className="text-gold-gradient italic">Leave A Lasting</span>
            <br />
            Impression.
          </motion.h2>

          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '60px' }}
            transition={{ duration: 1, delay: 1 }}
            className="h-[1px] bg-gradient-to-r from-gold to-transparent mb-4 sm:mb-6 mx-auto lg:mx-0 lg:origin-left"
          />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="text-xs sm:text-sm md:text-base text-platinum/50 font-light max-w-md mx-auto lg:mx-0 mb-8 sm:mb-10 leading-relaxed text-center lg:text-left"
          >
            Rare fragrances designed to become your signature.
            <br className="hidden sm:block" />
            Each scent is a masterpiece of over 200 hours of craft.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.1 }}
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto justify-center lg:justify-start"
          >
            <a
              href="#collection"
              className="btn-gold px-6 sm:px-8 py-3 sm:py-3.5 text-[10px] sm:text-[11px] text-center whitespace-nowrap"
            >
              Discover Collection
            </a>
            <a
              href="#notes"
              className="btn-gold-outline px-6 sm:px-8 py-3 sm:py-3.5 text-[10px] sm:text-[11px] text-center whitespace-nowrap"
            >
              Explore Notes
            </a>
          </motion.div>
        </div>

        {/* 3D Bottle */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, delay: 0.2 }}
          className="h-[300px] sm:h-[400px] md:h-[480px] lg:h-[560px] xl:h-[620px] w-full order-1 lg:order-2"
        >
          <PerfumeBottle3D />
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
        className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 sm:gap-3 z-10"
      >
        <span className="text-[8px] sm:text-[9px] tracking-luxury text-platinum/30">
          Scroll to Discover
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gold/40" />
        </motion.div>
      </motion.div>

      {/* Decorative side lines - desktop only */}
      <div className="absolute left-6 lg:left-8 top-1/4 bottom-1/4 w-[1px] bg-gradient-to-b from-transparent via-gold/15 to-transparent hidden lg:block" />
      <div className="absolute right-6 lg:right-8 top-1/4 bottom-1/4 w-[1px] bg-gradient-to-b from-transparent via-gold/15 to-transparent hidden lg:block" />
    </section>
  );
}
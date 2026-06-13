'use client';

import { useEffect, useState, useCallback } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const springConfig = { damping: 25, stiffness: 400, mass: 0.5 };
  const x = useSpring(cursorX, springConfig);
  const y = useSpring(cursorY, springConfig);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    cursorX.set(e.clientX);
    cursorY.set(e.clientY);
    if (!isVisible) setIsVisible(true);
  }, [isVisible, cursorX, cursorY]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    if (isMobile) return;

    window.addEventListener('mousemove', handleMouseMove);
    
    const handleHoverStart = () => setIsHovering(true);
    const handleHoverEnd = () => setIsHovering(false);
    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);
    const handleMouseLeave = () => setIsVisible(false);

    const interactiveElements = document.querySelectorAll('a, button, [role="button"], input, select, textarea, .cursor-pointer');
    interactiveElements.forEach((el) => {
      el.addEventListener('mouseenter', handleHoverStart);
      el.addEventListener('mouseleave', handleHoverEnd);
    });

    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
      interactiveElements.forEach((el) => {
        el.removeEventListener('mouseenter', handleHoverStart);
        el.removeEventListener('mouseleave', handleHoverEnd);
      });
    };
  }, [handleMouseMove]);

  if (!isVisible) return null;

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 z-[10000] pointer-events-none mix-blend-difference hidden md:block"
        style={{ x, y }}
      >
        <motion.div
          animate={{
            width: isClicking ? 8 : isHovering ? 60 : 16,
            height: isClicking ? 8 : isHovering ? 60 : 16,
            x: isClicking ? 4 : isHovering ? -30 : -8,
            y: isClicking ? 4 : isHovering ? -30 : -8,
            borderColor: isHovering ? 'rgba(212, 175, 55, 0.8)' : 'rgba(230, 230, 230, 0.6)',
          }}
          transition={{ type: 'spring', damping: 20, stiffness: 300 }}
          className="rounded-full border-2"
        />
      </motion.div>
      <motion.div
        className="fixed top-0 left-0 z-[10000] pointer-events-none hidden md:block"
        style={{ x, y }}
      >
        <motion.div
          animate={{
            width: isClicking ? 4 : 6,
            height: isClicking ? 4 : 6,
            x: isClicking ? 2 : -3,
            y: isClicking ? 2 : -3,
            backgroundColor: isHovering ? '#D4AF37' : '#E6E6E6',
          }}
          transition={{ type: 'spring', damping: 20, stiffness: 300 }}
          className="rounded-full"
        />
      </motion.div>
    </>
  );
}
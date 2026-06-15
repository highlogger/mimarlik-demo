'use client';
import { useEffect, useState } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

export default function CustomCursor() {
  const [isHovering, setIsHovering] = useState(false);
  const [isMobile, setIsMobile] = useState(true);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const springX = useSpring(cursorX, { stiffness: 180, damping: 18 });
  const springY = useSpring(cursorY, { stiffness: 180, damping: 18 });

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 768 || 'ontouchstart' in window);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  useEffect(() => {
    if (isMobile) return;

    const move = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const over = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest(
        'a, button, input, textarea, select, [role="button"]'
      );
      setIsHovering(!!el);
    };

    window.addEventListener('mousemove', move, { passive: true });
    document.addEventListener('mouseover', over, { passive: true });

    return () => {
      window.removeEventListener('mousemove', move);
      document.removeEventListener('mouseover', over);
    };
  }, [isMobile, cursorX, cursorY]);

  if (isMobile) return null;

  return (
    <>
      {/* Ring — her zaman görünür */}
      <motion.div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          x: springX,
          y: springY,
          width: 30,
          height: 30,
          marginLeft: -15,
          marginTop: -15,
          border: '1.5px solid rgba(201,169,110,0.4)',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 9999,
        }}
        animate={{ scale: isHovering ? 1.5 : 1 }}
        transition={{ duration: 0.25 }}
      />
      {/* Dot — her zaman görünür */}
      <motion.div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          x: springX,
          y: springY,
          width: 5,
          height: 5,
          marginLeft: -2.5,
          marginTop: -2.5,
          backgroundColor: '#C9A96E',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 9999,
          boxShadow: '0 0 6px rgba(201,169,110,0.5)',
        }}
        animate={{ scale: isHovering ? 2.2 : 1 }}
        transition={{ duration: 0.2 }}
      />
    </>
  );
}

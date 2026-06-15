'use client';
import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import Building3D from './Building3D';

export default function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const sectionHeight = rect.height;
      const sectionTop = rect.top;
      const viewportH = window.innerHeight;
      const totalScroll = sectionHeight - viewportH;
      if (totalScroll <= 0) { setProgress(0); return; }
      const scrolled = -sectionTop;
      setProgress(Math.max(0, Math.min(1, scrolled / totalScroll)));
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <div ref={sectionRef} style={{ height: '300vh', background: '#0A0A0A' }}>
      <div
        style={{
          position: 'sticky', top: 0, height: '100vh', width: '100%',
          overflow: 'hidden', background: '#0A0A0A',
        }}
      >
        {/* 3D House */}
        <div className="absolute inset-0 z-0">
          <Building3D scrollProgress={progress} className="h-full w-full" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/80 via-black/10 to-black/90" />
        </div>

        {/* Text overlay - dark background for readability */}
        <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center">
          <div
            className="absolute inset-0"
            style={{
              background: 'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0.55) 0%, transparent 60%)',
            }}
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative mb-6"
          >
            <span
              className="inline-flex items-center gap-3 rounded-full px-5 py-2 text-xs tracking-[0.3em] uppercase"
              style={{
                border: '1px solid rgba(201,169,110,0.25)',
                background: 'rgba(201,169,110,0.08)',
                color: '#D4B87A',
                backdropFilter: 'blur(8px)',
              }}
            >
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#C9A96E] animate-pulse" />
              Premium Mimarlık
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.5 }}
            className="relative display-xl max-w-5xl"
            style={{ color: '#F5F0EB', textShadow: '0 2px 30px rgba(0,0,0,0.8)' }}
          >
            Hayalinizdeki
            <br />
            <span className="text-gold-gradient">Evi</span> Birlikte
            <br />
            İnşa Edelim
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="relative mt-8 max-w-xl text-base font-light leading-relaxed md:text-lg"
            style={{ color: '#D0C8BC', textShadow: '0 1px 20px rgba(0,0,0,0.8)' }}
          >
            Doktor Mimarlık — her detayıyla hayatınıza değer katacak,
            ultra lüks ve özgün yaşam alanları tasarlıyoruz.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.1 }}
            className="pointer-events-auto relative mt-10 flex flex-col items-center gap-4 sm:flex-row"
          >
            <a
              href="/projeler"
              className="rounded-full px-8 py-3.5 text-sm font-medium transition-all hover:shadow-[0_0_30px_rgba(201,169,110,0.3)]"
              style={{ background: '#C9A96E', color: '#0A0A0A' }}
            >
              Projeleri Keşfedin
            </a>
            <a
              href="/hakkimizda"
              className="rounded-full border border-white/25 px-8 py-3.5 text-sm font-light transition-all hover:border-[#C9A96E]/50"
              style={{ color: '#F5F0EB', backdropFilter: 'blur(8px)', background: 'rgba(0,0,0,0.2)' }}
            >
              Bizi Tanıyın →
            </a>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 1 }}
          className="pointer-events-none absolute bottom-10 left-1/2 z-10 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center gap-2"
          >
            <span className="text-[10px] tracking-[0.3em] uppercase" style={{ color: '#6B6560' }}>
              Aşağı Kaydır
            </span>
            <div className="h-10 w-px bg-gradient-to-b from-[#C9A96E]/60 to-transparent" />
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

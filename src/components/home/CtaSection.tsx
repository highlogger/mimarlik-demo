'use client';
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Link from 'next/link';

export default function CtaSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1, 0.95]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.8, 1, 1, 0.8]);

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-black py-28 lg:py-40">
      {/* Gold radial background */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/5 blur-[150px]" />

      <motion.div
        style={{ scale, opacity }}
        className="relative mx-auto max-w-4xl px-6 text-center"
      >
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-4 inline-block text-xs tracking-[0.3em] text-gold uppercase"
        >
          Birlikte Çalışalım
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="display-lg"
        >
          Hayalinizdeki
          <br />
          <span className="text-gold-gradient">Projeyi</span> Hayata
          <br />
          Geçirelim
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mx-auto mt-6 max-w-xl text-base font-light text-text-secondary"
        >
          Projenizi bize anlatın, size özel çözümlerimizle en kısa sürede
          dönüş yapalım. İlk adımı atmak için hemen iletişime geçin.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
        >
          <Link
            href="/iletisim"
            className="group relative overflow-hidden rounded-full bg-gold px-10 py-4 font-medium text-black transition-all duration-500 hover:shadow-[0_0_50px_rgba(201,169,110,0.3)]"
          >
            <span className="relative z-10 text-sm">Ücretsiz Danışmanlık Alın</span>
            <div className="absolute inset-0 z-0 bg-gradient-to-r from-gold-light via-gold to-gold-dark opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          </Link>
          <Link
            href="/projeler"
            className="rounded-full border border-white/15 px-10 py-4 text-sm font-light text-text-secondary backdrop-blur-sm transition-all duration-500 hover:border-gold/40 hover:text-gold"
          >
            Portföyümüzü İnceleyin
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}

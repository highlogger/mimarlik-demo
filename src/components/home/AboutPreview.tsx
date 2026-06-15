'use client';
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Link from 'next/link';
import ArchVisual from '../ui/ArchVisual';

export default function AboutPreview() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const textY = useTransform(scrollYProgress, [0, 1], [-30, 30]);

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-rich-black py-24 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Image side */}
          <motion.div style={{ y: imageY }} className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-border/50">
              <ArchVisual variant="office" className="h-full w-full" />

              {/* Experience badge */}
              <div className="absolute right-6 bottom-6 flex h-24 w-24 flex-col items-center justify-center rounded-full bg-black/60 text-center backdrop-blur-md">
                <span className="font-serif text-2xl font-bold text-gold">25</span>
                <span className="text-[9px] leading-tight text-text-secondary">
                  Yıllık
                  <br />
                  Deneyim
                </span>
              </div>
            </div>
          </motion.div>

          {/* Text side */}
          <motion.div style={{ y: textY }}>
            <span className="mb-4 inline-block text-xs tracking-[0.3em] text-gold uppercase">
              Hakkımızda
            </span>
            <h2 className="display-md">
              Doktor Mimarlık
              <br />
              <span className="text-gold-gradient">Farkı</span>
            </h2>

            <div className="mt-6 space-y-4">
              <p className="text-base leading-relaxed text-text-secondary">
                25 yıllık deneyimimizle, yaşam alanlarını sanat eserine
                dönüştürüyoruz. Her projemiz, estetik ve fonksiyonelliğin
                kusursuz birleşimini yansıtır.
              </p>
              <p className="text-base leading-relaxed text-text-secondary">
                Uluslararası ödüllü mimarlarımız, en son teknolojileri ve
                sürdürülebilir tasarım prensiplerini kullanarak geleceğin
                yapılarını inşa ediyor.
              </p>
            </div>

            {/* Mini stats */}
            <div className="mt-8 grid grid-cols-3 gap-6 border-t border-border pt-8">
              {[
                { value: '150+', label: 'Proje' },
                { value: '12', label: 'Ödül' },
                { value: '45+', label: 'Uzman' },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="font-serif text-2xl font-semibold text-text-primary">
                    {stat.value}
                  </div>
                  <p className="mt-1 text-xs text-text-muted">{stat.label}</p>
                </div>
              ))}
            </div>

            <Link
              href="/hakkimizda"
              className="group mt-8 inline-flex items-center gap-2 text-sm text-gold transition-all hover:gap-3"
            >
              Daha Fazla Bilgi
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

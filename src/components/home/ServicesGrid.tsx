'use client';
import { useRef } from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '../ui/SectionHeading';

const SERVICES = [
  {
    icon: '◆',
    title: 'Mimari Tasarım',
    description:
      'Konut, ticari ve karma kullanımlı projeler için yenilikçi ve sürdürülebilir mimari çözümler.',
    features: ['Konsept Tasarım', '3D Görselleştirme', 'Uygulama Projesi'],
  },
  {
    icon: '◇',
    title: 'İç Mimari',
    description:
      'Lüks yaşam alanları için özel tasarlanmış, estetik ve fonksiyonelliği birleştiren iç mekan çözümleri.',
    features: ['Mekan Planlaması', 'Mobilya Tasarımı', 'Aydınlatma Tasarımı'],
  },
  {
    icon: '◈',
    title: 'Peyzaj Mimarisi',
    description:
      'Yapı ile doğa arasında uyumlu bir denge kuran, sürdürülebilir peyzaj tasarım çözümleri.',
    features: ['Bahçe Tasarımı', 'Kentsel Peyzaj', 'Çatı Bahçeleri'],
  },
  {
    icon: '⬖',
    title: 'Proje Yönetimi',
    description:
      'Baştan sona profesyonel proje yönetimi ile zamanında ve bütçeye uygun teslimat garantisi.',
    features: ['Bütçe Yönetimi', 'İhale Süreci', 'Şantiye Kontrol'],
  },
];

export default function ServicesGrid() {
  return (
    <section className="relative overflow-hidden bg-rich-black py-24 lg:py-32">
      {/* Background decorative element */}
      <div className="pointer-events-none absolute -top-40 -right-40 h-96 w-96 rounded-full bg-gold/3 blur-3xl" />

      <div className="relative mx-auto max-w-[1440px] px-6 lg:px-12">
        <SectionHeading
          label="Hizmetler"
          title="Bütünsel Yaklaşım"
          subtitle="Tasarımdan uygulamaya, her aşamada yanınızdayız."
        />

        <div className="mt-16 grid gap-px overflow-hidden rounded-2xl bg-border">
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="group relative bg-surface p-8 transition-all duration-500 hover:bg-surface-raised md:p-10"
            >
              {/* Gold corner accent on hover */}
              <div className="absolute top-0 right-0 h-12 w-12 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                <div className="absolute top-0 right-0 h-px w-8 bg-gradient-to-l from-gold/50 to-transparent" />
                <div className="absolute top-0 right-0 h-8 w-px bg-gradient-to-b from-gold/50 to-transparent" />
              </div>

              <span className="text-2xl text-gold transition-transform duration-500 group-hover:scale-110 inline-block">
                {service.icon}
              </span>
              <h3 className="mt-5 font-serif text-xl font-medium text-text-primary transition-colors duration-300 group-hover:text-gold">
                {service.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                {service.description}
              </p>

              {/* Feature list */}
              <ul className="mt-6 space-y-2">
                {service.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-2 text-xs text-text-muted"
                  >
                    <span className="h-px w-3 bg-gold/40 transition-all duration-300 group-hover:w-5 group-hover:bg-gold/80" />
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

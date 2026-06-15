'use client';
import { motion } from 'framer-motion';
import SectionHeading from '@/components/ui/SectionHeading';
import ArchVisual from '@/components/ui/ArchVisual';

const TEAM = [
  {
    name: 'Dr. Ahmet Yılmaz',
    role: 'Kurucu & Baş Mimar',
    description: '25 yıllık deneyim, İTÜ Mimarlık mezunu, 12 uluslararası ödül.',
    initials: 'AY',
  },
  {
    name: 'Zeynep Kaya',
    role: 'Tasarım Direktörü',
    description: 'AA Diploma, sürdürülebilir mimari uzmanı, 15 yıllık deneyim.',
    initials: 'ZK',
  },
  {
    name: 'Mehmet Demir',
    role: 'Proje Yöneticisi',
    description: 'PMP sertifikalı, büyük ölçekli projelerde 18 yıllık tecrübe.',
    initials: 'MD',
  },
  {
    name: 'Elif Şahin',
    role: 'İç Mimar',
    description: 'Mimar Sinan mezunu, lüks konut ve otel projeleri uzmanı.',
    initials: 'EŞ',
  },
];

const TIMELINE = [
  { year: '2000', event: 'Doktor Mimarlık, İstanbul\'da kuruldu.' },
  { year: '2005', event: 'İlk uluslararası ödül — Aga Khan Mimarlık Ödülü finalisti.' },
  { year: '2010', event: 'Ankara ve İzmir ofisleri açıldı. Ekip 50 kişiye ulaştı.' },
  { year: '2015', event: 'Sürdürülebilir mimaride LEED Platinum sertifikalı ilk proje.' },
  { year: '2020', event: '100. proje tamamlandı. Dijital dönüşüm yatırımları başladı.' },
  { year: '2025', event: '150+ tamamlanan proje, 12 uluslararası ödül, global tanınırlık.' },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-black pt-28">
      {/* Hero */}
      <section className="relative overflow-hidden px-6 py-20 lg:px-12">
        <div className="pointer-events-none absolute top-1/2 left-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/3 blur-[150px]" />
        <div className="relative mx-auto max-w-[1440px]">
          <SectionHeading
            label="Hakkımızda"
            title="Mimarlıkta Mükemmellik"
            subtitle="25 yıldır, yaşam alanlarını sanat eserine dönüştürüyoruz."
          />
        </div>
      </section>

      {/* Story Section */}
      <section className="px-6 py-16 lg:px-12">
        <div className="mx-auto max-w-[1440px]">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <h3 className="font-serif text-2xl font-medium text-text-primary">
                Hikayemiz
              </h3>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-text-secondary">
                <p>
                  Doktor Mimarlık, 2000 yılında Dr. Ahmet Yılmaz tarafından
                  İstanbul&apos;da kuruldu. Kurulduğu günden bu yana, mimarlığın
                  sadece yapı inşa etmek olmadığını, yaşam alanları yaratmak
                  olduğunu savundu.
                </p>
                <p>
                  Bugün 45&apos;ten fazla uzman mimar ve mühendisten oluşan
                  ekibimizle, Türkiye&apos;nin dört bir yanında ve yurt dışında
                  projeler üretiyoruz. Her projemizde estetik, fonksiyonellik ve
                  sürdürülebilirliği bir araya getiriyoruz.
                </p>
                <p>
                  12 uluslararası ödül ve 150&apos;den fazla tamamlanmış proje ile
                  sektördeki lider konumumuzu pekiştiriyoruz.
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="relative aspect-square overflow-hidden rounded-2xl border border-border/50">
                <ArchVisual variant="blueprint" className="h-full w-full" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-rich-black px-6 py-20 lg:px-12">
        <div className="mx-auto max-w-4xl">
          <h3 className="text-center font-serif text-2xl font-medium text-text-primary">
            Kilometre Taşları
          </h3>
          <div className="relative mt-12">
            {/* Center line */}
            <div className="absolute top-0 left-4 h-full w-px bg-gradient-to-b from-gold/50 via-gold/20 to-transparent md:left-1/2" />

            <div className="space-y-10">
              {TIMELINE.map((item, i) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className={`relative flex items-start gap-6 md:gap-12 ${
                    i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Dot on timeline */}
                  <div className="absolute left-4 z-10 h-3 w-3 -translate-x-[5px] rounded-full border-2 border-gold bg-black md:left-1/2 md:-translate-x-[5px]" />

                  <div className={`pl-12 md:pl-0 md:w-1/2 ${i % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                    <span className="font-serif text-xl font-semibold text-gold">
                      {item.year}
                    </span>
                    <p className="mt-2 text-sm text-text-secondary">
                      {item.event}
                    </p>
                  </div>

                  {/* Spacer for the other side */}
                  <div className="hidden md:block md:w-1/2" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="px-6 py-20 lg:px-12">
        <div className="mx-auto max-w-[1440px]">
          <SectionHeading
            label="Ekip"
            title="Uzman Kadro"
            subtitle="Her biri alanında uzman, tutkulu mimarlar ve tasarımcılar."
          />

          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group rounded-2xl border border-border/50 bg-surface p-8 text-center transition-all duration-500 hover:border-gold/20 hover:shadow-gold"
              >
                {/* Avatar */}
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gold/10 ring-1 ring-gold/30 transition-all duration-500 group-hover:bg-gold/15 group-hover:ring-gold/50">
                  <span className="font-serif text-xl font-semibold text-gold">
                    {member.initials}
                  </span>
                </div>

                <h4 className="mt-5 font-serif text-lg font-medium text-text-primary">
                  {member.name}
                </h4>
                <p className="mt-1 text-sm text-gold">{member.role}</p>
                <p className="mt-3 text-sm leading-relaxed text-text-muted">
                  {member.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

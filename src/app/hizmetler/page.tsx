'use client';
import { motion } from 'framer-motion';
import SectionHeading from '@/components/ui/SectionHeading';
import Link from 'next/link';

const SERVICES = [
  {
    icon: '◆',
    title: 'Mimari Tasarım',
    subtitle: 'Konseptten Uygulamaya',
    description:
      'İhtiyaçlarınıza özel, estetik ve fonksiyonel mimari çözümler üretiyoruz. Konsept tasarımdan uygulama projesine kadar tüm süreçlerde yanınızdayız.',
    details: [
      'Mimari konsept ve avan proje',
      '3D görselleştirme ve animasyon',
      'Uygulama projesi ve detay çizimleri',
      'Statik proje koordinasyonu',
      'Ruhsatlandırma süreç yönetimi',
    ],
  },
  {
    icon: '◇',
    title: 'İç Mimari Tasarım',
    subtitle: 'Mekanlara Ruh Katan Tasarım',
    description:
      'Lüks konut, ofis ve ticari mekanlar için özel iç mimari çözümler. Her detayın özenle düşünüldüğü, kişiye özel yaşam alanları.',
    details: [
      'Mekan planlaması ve yerleşim',
      'Özel mobilya ve sabit donatı tasarımı',
      'Aydınlatma tasarımı ve otomasyon',
      'Malzeme ve renk danışmanlığı',
      'Uygulama ve şantiye kontrol',
    ],
  },
  {
    icon: '◈',
    title: 'Peyzaj Mimarisi',
    subtitle: 'Doğa ile Uyumlu Tasarım',
    description:
      'Sürdürülebilir peyzaj çözümleri ile yapılarınızı doğayla buluşturuyoruz. Sert zemin, bitkilendirme ve su öğelerinde bütünsel yaklaşım.',
    details: [
      'Bahçe ve teras peyzajı',
      'Kentsel peyzaj ve meydan tasarımı',
      'Çatı bahçeleri ve dikey yeşil cepheler',
      'Sulama ve drenaj sistemleri',
      'Sürdürülebilir peyzaj yönetimi',
    ],
  },
  {
    icon: '⬖',
    title: 'Proje Yönetimi',
    subtitle: 'Zamanında, Bütçeye Uygun',
    description:
      'Baştan sona profesyonel proje yönetimi hizmeti. İhale sürecinden şantiye kontrolüne, maliyet yönetiminden kalite kontrole eksiksiz çözüm.',
    details: [
      'Bütçe ve maliyet yönetimi',
      'İhale dosyası hazırlama ve değerlendirme',
      'Sözleşme yönetimi',
      'Şantiye kontrol ve ilerleme raporlaması',
      'Kalite kontrol ve teslim yönetimi',
    ],
  },
  {
    icon: '⬗',
    title: 'Restorasyon',
    subtitle: 'Tarihe Saygılı Dokunuş',
    description:
      'Tarihi yapıların ruhuna saygılı, modern tekniklerle güçlendirilmiş restorasyon projeleri. Geçmişi geleceğe taşıyan köprüler kuruyoruz.',
    details: [
      'Rölöve ve restitüsyon projeleri',
      'Restorasyon ve konservasyon',
      'Yapısal güçlendirme',
      'Yeniden işlevlendirme projeleri',
      'Koruma kurulu süreç yönetimi',
    ],
  },
  {
    icon: '⟐',
    title: 'Danışmanlık',
    subtitle: 'Uzman Görüşü',
    description:
      'Mimari danışmanlık, fizibilite çalışmaları ve değer mühendisliği hizmetleri. Projelerinizin her aşamasında stratejik çözüm ortağınız.',
    details: [
      'Fizibilite ve ön etüd çalışmaları',
      'Değer mühendisliği',
      'Enerji verimliliği danışmanlığı',
      'LEED/BREEAM sertifikasyon danışmanlığı',
      'Yatırım danışmanlığı',
    ],
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-black pt-28">
      {/* Hero */}
      <section className="relative overflow-hidden px-6 py-20 lg:px-12">
        <div className="pointer-events-none absolute top-1/2 left-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/3 blur-[150px]" />
        <div className="relative mx-auto max-w-[1440px]">
          <SectionHeading
            label="Hizmetler"
            title="Kapsamlı Çözümler"
            subtitle="Tasarımdan uygulamaya, her aşamada profesyonel hizmet."
          />
        </div>
      </section>

      {/* Services List */}
      <section className="px-6 py-16 lg:px-12">
        <div className="mx-auto max-w-[1440px] space-y-6">
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="group rounded-2xl border border-border/50 bg-surface p-8 transition-all duration-500 hover:border-gold/20 hover:shadow-gold md:p-10"
            >
              <div className="grid gap-8 lg:grid-cols-3">
                {/* Left - Title */}
                <div>
                  <span className="text-2xl text-gold">{service.icon}</span>
                  <h3 className="mt-4 font-serif text-2xl font-medium text-text-primary transition-colors group-hover:text-gold">
                    {service.title}
                  </h3>
                  <p className="mt-1 text-sm text-gold/70">{service.subtitle}</p>
                </div>

                {/* Center - Description */}
                <div>
                  <p className="text-sm leading-relaxed text-text-secondary">
                    {service.description}
                  </p>
                </div>

                {/* Right - Details */}
                <div>
                  <ul className="space-y-2">
                    {service.details.map((detail) => (
                      <li
                        key={detail}
                        className="flex items-center gap-3 text-sm text-text-muted"
                      >
                        <span className="h-px w-4 bg-gold/30 transition-all duration-300 group-hover:w-6 group-hover:bg-gold/60" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-20 lg:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <h3 className="font-serif text-3xl font-medium text-text-primary">
            Projenize Özel Çözümler İçin
          </h3>
          <p className="mt-4 text-text-secondary">
            Size özel hizmet paketimizi oluşturmak için hemen iletişime geçin.
          </p>
          <Link
            href="/iletisim"
            className="group mt-8 inline-flex items-center gap-2 rounded-full bg-gold px-8 py-3.5 text-sm font-medium text-black transition-all hover:shadow-[0_0_40px_rgba(201,169,110,0.3)]"
          >
            İletişime Geç
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </section>
    </div>
  );
}

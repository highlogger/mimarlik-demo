'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeading from '@/components/ui/SectionHeading';
import ArchVisual from '@/components/ui/ArchVisual';

const CATEGORIES = ['Tümü', 'Konut', 'Villa', 'Ticari', 'Kültürel', 'Karma'];

const ALL_PROJECTS = [
  {
    id: 1,
    title: 'İstanbul Sapphire Rezidans',
    category: 'Konut',
    location: 'İstanbul, Beşiktaş',
    year: '2024',
    area: '45.000 m²',
    description: 'Modern yaşamın zirvesi — 45 katlı ultra lüks rezidans kulesi.',
    color: '#1A1A2E',
    featured: true,
  },
  {
    id: 2,
    title: 'Bodrum Mandarin Villaları',
    category: 'Villa',
    location: 'Muğla, Bodrum',
    year: '2023',
    area: '8.500 m²',
    description: 'Ege\'nin incisi — doğa ile uyumlu minimalist tatil villaları.',
    color: '#16213E',
    featured: true,
  },
  {
    id: 3,
    title: 'Ankara İş Kulesi',
    category: 'Ticari',
    location: 'Ankara, Çankaya',
    year: '2024',
    area: '32.000 m²',
    description: 'Başkentin yeni silüeti — 35 katlı premium ofis kulesi.',
    color: '#0F3460',
    featured: false,
  },
  {
    id: 4,
    title: 'Antalya Kültür Merkezi',
    category: 'Kültürel',
    location: 'Antalya, Muratpaşa',
    year: '2023',
    area: '12.000 m²',
    description: 'Akdeniz\'in kültür mabedi — çağdaş mimari ile geleneksel formlar.',
    color: '#1A1A2E',
    featured: true,
  },
  {
    id: 5,
    title: 'İzmir Marina Rezidans',
    category: 'Konut',
    location: 'İzmir, Karşıyaka',
    year: '2024',
    area: '28.000 m²',
    description: 'Deniz manzaralı lüks yaşam — 28 katlı sahil rezidansı.',
    color: '#16213E',
    featured: false,
  },
  {
    id: 6,
    title: 'Bursa Alışveriş Kompleksi',
    category: 'Ticari',
    location: 'Bursa, Nilüfer',
    year: '2023',
    area: '55.000 m²',
    description: 'Modern ticaretin merkezi — açık ve kapalı alanlarıyla yaşam kompleksi.',
    color: '#0F3460',
    featured: false,
  },
  {
    id: 7,
    title: 'Kapadokya Butik Otel',
    category: 'Karma',
    location: 'Nevşehir, Ürgüp',
    year: '2024',
    area: '4.200 m²',
    description: 'Doğal dokuya saygılı — peri bacaları arasında lüks konaklama.',
    color: '#1A1A2E',
    featured: false,
  },
  {
    id: 8,
    title: 'Trabzon Sahil Evleri',
    category: 'Villa',
    location: 'Trabzon, Yomra',
    year: '2023',
    area: '6.800 m²',
    description: 'Karadeniz\'in huzuru — geleneksel mimariden ilham alan modern villalar.',
    color: '#16213E',
    featured: false,
  },
  {
    id: 9,
    title: 'Eskişehir Kongre Merkezi',
    category: 'Kültürel',
    location: 'Eskişehir, Odunpazarı',
    year: '2024',
    area: '18.000 m²',
    description: 'Anadolu\'nun buluşma noktası — modern kongre ve etkinlik merkezi.',
    color: '#0F3460',
    featured: false,
  },
];

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState('Tümü');
  const [selectedProject, setSelectedProject] = useState<number | null>(null);

  const filtered =
    activeCategory === 'Tümü'
      ? ALL_PROJECTS
      : ALL_PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <div className="min-h-screen bg-black pt-28">
      {/* Page Header */}
      <section className="px-6 py-16 lg:px-12">
        <div className="mx-auto max-w-[1440px]">
          <SectionHeading
            label="Portföy"
            title="Tüm Projeler"
            subtitle="Her ölçekte ve her sektörde, ödüllü mimari projelerimiz."
            align="left"
          />
        </div>
      </section>

      {/* Filter Bar */}
      <section className="sticky top-[72px] z-40 border-y border-border/50 bg-black/80 backdrop-blur-xl">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="flex items-center gap-1 overflow-x-auto py-4">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`relative whitespace-nowrap rounded-full px-5 py-2 text-sm transition-all duration-300 ${
                  activeCategory === category
                    ? 'bg-gold/15 text-gold border border-gold/30'
                    : 'text-text-muted hover:text-text-secondary border border-transparent hover:border-border'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Project Grid */}
      <section className="px-6 py-16 lg:px-12">
        <div className="mx-auto max-w-[1440px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              {filtered.map((project, i) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  onClick={() => setSelectedProject(project.id)}
                  className="group cursor-pointer"
                >
                  {/* Project visual */}
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border/50 transition-all duration-500 group-hover:border-gold/30 group-hover:shadow-gold">
                    <ArchVisual
                      variant={project.id % 5 === 0 ? 'blueprint' : project.id % 4 === 0 ? 'cultural' : project.id % 3 === 0 ? 'office' : project.id % 2 === 0 ? 'villa' : 'modern'}
                      className="h-full w-full"
                    />

                    {/* Category badge */}
                    <span className="absolute top-4 left-4 z-10 rounded-full bg-black/50 px-3 py-1 text-xs text-text-secondary backdrop-blur-md">
                      {project.category}
                    </span>

                    {/* Featured badge */}
                    {project.featured && (
                      <span className="absolute top-4 right-4 z-10 rounded-full bg-gold/20 px-3 py-1 text-xs text-gold backdrop-blur-md">
                        Öne Çıkan
                      </span>
                    )}

                    {/* Hover overlay */}
                    <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 backdrop-blur-sm transition-all duration-500 group-hover:opacity-100">
                      <span className="rounded-full border border-gold/50 bg-gold/10 px-6 py-2.5 text-sm text-gold backdrop-blur-sm">
                        Detayları Gör
                      </span>
                    </div>

                    {/* Gold line bottom */}
                    <div className="absolute right-0 bottom-0 left-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent transition-all duration-500 group-hover:via-gold/50" />
                  </div>

                  {/* Project Info */}
                  <div className="mt-4 px-1">
                    <h3 className="font-serif text-lg font-medium text-text-primary transition-colors group-hover:text-gold">
                      {project.title}
                    </h3>
                    <div className="mt-1 flex items-center gap-3 text-xs text-text-muted">
                      <span>{project.location}</span>
                      <span className="h-1 w-1 rounded-full bg-text-muted" />
                      <span>{project.year}</span>
                      <span className="h-1 w-1 rounded-full bg-text-muted" />
                      <span>{project.area}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[300] flex items-center justify-center bg-black/80 backdrop-blur-xl p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[85vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-border bg-surface p-8 md:p-10"
            >
              {(() => {
                const project = ALL_PROJECTS.find((p) => p.id === selectedProject);
                if (!project) return null;
                return (
                  <>
                    <button
                      onClick={() => setSelectedProject(null)}
                      className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full border border-border text-text-muted transition-all hover:border-gold/50 hover:text-gold"
                    >
                      ✕
                    </button>

                    <div className="aspect-video rounded-xl overflow-hidden">
                      <ArchVisual variant="blueprint" className="h-full w-full" />
                    </div>

                    <span className="mt-6 inline-block rounded-full bg-gold/10 px-3 py-1 text-xs text-gold">
                      {project.category}
                    </span>

                    <h2 className="mt-3 font-serif text-2xl font-medium text-text-primary">
                      {project.title}
                    </h2>

                    <div className="mt-3 flex flex-wrap gap-4 text-sm text-text-muted">
                      <span>📍 {project.location}</span>
                      <span>📅 {project.year}</span>
                      <span>📐 {project.area}</span>
                    </div>

                    <p className="mt-6 text-base leading-relaxed text-text-secondary">
                      {project.description}
                    </p>

                    <div className="mt-8 rounded-xl border border-border bg-rich-black p-6">
                      <h4 className="text-sm font-medium text-text-primary">
                        Proje Detayları
                      </h4>
                      <p className="mt-2 text-sm text-text-muted">
                        Bu proje, sürdürülebilir malzeme kullanımı, enerji verimliliği ve
                        kullanıcı konforu ön planda tutularak tasarlanmıştır. Modern
                        mimari çizgiler ile yerel dokunun uyumlu bir sentezi
                        hedeflenmiştir.
                      </p>
                    </div>

                    <button
                      onClick={() => setSelectedProject(null)}
                      className="mt-8 w-full rounded-full border border-gold/30 bg-gold/10 py-3 text-sm text-gold transition-all hover:bg-gold hover:text-black"
                    >
                      Kapat
                    </button>
                  </>
                );
              })()}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

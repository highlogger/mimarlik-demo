'use client';
import { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionHeading from '../ui/SectionHeading';
import ArchVisual from '../ui/ArchVisual';
import Link from 'next/link';

gsap.registerPlugin(ScrollTrigger);

const PROJECTS = [
  {
    id: 1,
    title: 'İstanbul Sapphire Rezidans',
    category: 'Konut',
    location: 'İstanbul, Beşiktaş',
    description: 'Modern yaşamın zirvesi — 45 katlı ultra lüks rezidans kulesi.',
    color: '#1A1A2E',
  },
  {
    id: 2,
    title: 'Bodrum Mandarin Villaları',
    category: 'Villa',
    location: 'Muğla, Bodrum',
    description: 'Ege\'nin incisi — doğa ile uyumlu minimalist tatil villaları.',
    color: '#16213E',
  },
  {
    id: 3,
    title: 'Ankara İş Kulesi',
    category: 'Ticari',
    location: 'Ankara, Çankaya',
    description: 'Başkentin yeni silüeti — 35 katlı premium ofis kulesi.',
    color: '#0F3460',
  },
  {
    id: 4,
    title: 'Antalya Kültür Merkezi',
    category: 'Kültürel',
    location: 'Antalya, Muratpaşa',
    description: 'Akdeniz\'in kültür mabedi — çağdaş mimari ile geleneksel formlar.',
    color: '#1A1A2E',
  },
];

export default function ProjectShowcase() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const cards = gsap.utils.toArray<HTMLElement>('.project-card');

    cards.forEach((card, i) => {
      gsap.fromTo(
        card,
        { opacity: 0, y: 80, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top bottom-=100',
            end: 'top center',
            scrub: false,
          },
        }
      );
    });
  }, []);

  return (
    <section ref={sectionRef} className="relative bg-black py-24 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <SectionHeading
          label="Portföy"
          title="Seçkin Projeler"
          subtitle="Her biri kendi hikayesini anlatan, ödüllü mimari projelerimizden bir seçki."
        />

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {PROJECTS.map((project) => (
            <Link
              key={project.id}
              href={`/projeler`}
              className="project-card group relative overflow-hidden rounded-2xl border border-border/50 bg-surface transition-all duration-500 hover:border-gold/30 hover:shadow-gold"
            >
              {/* Project visual with ArchVisual */}
              <div className="relative h-72 overflow-hidden">
                <ArchVisual
                  variant={project.id === 1 ? 'modern' : project.id === 2 ? 'villa' : project.id === 3 ? 'office' : project.id === 4 ? 'cultural' : 'blueprint'}
                  className="h-full w-full"
                />

                {/* Category badge */}
                <span className="absolute top-4 left-4 z-10 rounded-full bg-black/50 px-3 py-1 text-xs text-text-secondary backdrop-blur-md">
                  {project.category}
                </span>

                {/* Gold accent line */}
                <div className="absolute bottom-0 left-0 right-0 z-10 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

                {/* Hover overlay */}
                <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <div className="absolute bottom-6 left-6 right-6">
                    <span className="text-sm text-gold">Keşfet →</span>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-serif text-xl font-medium text-text-primary transition-colors group-hover:text-gold">
                  {project.title}
                </h3>
                <p className="mt-1 text-sm text-text-muted">{project.location}</p>
                <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-text-secondary">
                  {project.description}
                </p>
              </div>

              {/* Gold gradient border on hover */}
              <div className="absolute inset-0 rounded-2xl border border-transparent transition-all duration-500 group-hover:border-gold/20" />
            </Link>
          ))}
        </div>

        {/* View all button */}
        <div className="mt-12 text-center">
          <Link
            href="/projeler"
            className="group inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm text-text-secondary transition-all duration-500 hover:border-gold/40 hover:text-gold"
          >
            Tüm Projeleri Gör
            <span className="transition-transform duration-500 group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

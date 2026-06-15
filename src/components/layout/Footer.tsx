'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';

const FOOTER_LINKS = {
  Keşfet: [
    { label: 'Ana Sayfa', href: '/' },
    { label: 'Projeler', href: '/projeler' },
    { label: 'Hakkımızda', href: '/hakkimizda' },
    { label: 'Hizmetler', href: '/hizmetler' },
  ],
  İletişim: [
    { label: 'İletişim Formu', href: '/iletisim' },
    { label: 'info@doktormimarlik.com', href: 'mailto:info@doktormimarlik.com' },
    { label: '+90 (212) 555 00 00', href: 'tel:+902125550000' },
    { label: 'İstanbul, Türkiye', href: '#' },
  ],
  Sosyal: [
    { label: 'Instagram', href: '#' },
    { label: 'LinkedIn', href: '#' },
    { label: 'Behance', href: '#' },
    { label: 'Pinterest', href: '#' },
  ],
};

export default function Footer() {
  return (
    <footer className="relative border-t border-border bg-rich-black">
      {/* Gold glow line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />

      <div className="mx-auto max-w-[1440px] px-6 py-20 lg:px-12">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link href="/" className="group mb-6 inline-flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-gold/30 bg-gold/10 transition-all duration-500 group-hover:border-gold/60 group-hover:shadow-[0_0_40px_rgba(201,169,110,0.2)]">
                <span className="font-serif text-2xl font-semibold text-gold">D</span>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-base font-medium tracking-[0.2em] text-text-primary uppercase">
                  Doktor
                </span>
                <span className="font-sans text-[10px] tracking-[0.3em] text-text-muted uppercase">
                  Mimarlık
                </span>
              </div>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-text-muted">
              Geleceğin yapılarını tasarlıyoruz. Ultra lüks mimari projeler, yenilikçi
              tasarım anlayışı ve kusursuz estetik ile yaşam alanlarınızı dönüştürüyoruz.
            </p>

            {/* Newsletter */}
            <div className="mt-8">
              <p className="mb-3 text-xs tracking-[0.2em] text-text-muted uppercase">
                Bültene Katılın
              </p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="E-posta adresiniz"
                  className="flex-1 border-b border-border bg-transparent px-0 py-2 text-sm text-text-primary outline-none transition-colors placeholder:text-text-muted/50 focus:border-gold/50"
                />
                <button className="border-b border-gold/40 px-3 py-2 text-sm text-gold transition-colors hover:border-gold hover:text-gold-light">
                  →
                </button>
              </div>
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title}>
              <h4 className="mb-5 font-sans text-xs tracking-[0.2em] text-text-muted uppercase">
                {title}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-text-secondary transition-colors duration-300 hover:text-gold"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 md:flex-row">
          <p className="text-xs text-text-muted">
            &copy; {new Date().getFullYear()} Doktor Mimarlık. Tüm hakları saklıdır.
          </p>
          <div className="flex gap-6 text-xs text-text-muted">
            <Link href="#" className="transition-colors hover:text-text-secondary">
              KVKK Aydınlatma Metni
            </Link>
            <Link href="#" className="transition-colors hover:text-text-secondary">
              Çerez Politikası
            </Link>
            <Link href="#" className="transition-colors hover:text-text-secondary">
              Gizlilik Politikası
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

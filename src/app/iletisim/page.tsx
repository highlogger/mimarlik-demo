'use client';
import { useState, FormEvent } from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '@/components/ui/SectionHeading';

const CONTACT_INFO = [
  {
    icon: '📍',
    title: 'Adres',
    lines: [
      'Doktor Mimarlık Genel Merkez',
      'Levent Mah. Büyükdere Cad. No:123',
      'Şişli / İstanbul, Türkiye',
    ],
  },
  {
    icon: '📞',
    title: 'Telefon',
    lines: ['+90 (212) 555 00 00', '+90 (212) 555 00 01'],
  },
  {
    icon: '✉️',
    title: 'E-posta',
    lines: ['info@doktormimarlik.com', 'proje@doktormimarlik.com'],
  },
  {
    icon: '🕐',
    title: 'Çalışma Saatleri',
    lines: ['Pazartesi - Cuma: 09:00 - 18:00', 'Cumartesi: 10:00 - 14:00'],
  },
];

export default function ContactPage() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-black pt-28">
      {/* Hero */}
      <section className="relative overflow-hidden px-6 py-20 lg:px-12">
        <div className="pointer-events-none absolute top-1/2 left-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/3 blur-[150px]" />
        <div className="relative mx-auto max-w-[1440px]">
          <SectionHeading
            label="İletişim"
            title="Projenizi Anlatın"
            subtitle="Hayalinizdeki projeyi birlikte hayata geçirelim. Bir kahve içmeye bekliyoruz."
          />
        </div>
      </section>

      <section className="px-6 pb-20 lg:px-12">
        <div className="mx-auto max-w-[1440px]">
          <div className="grid gap-12 lg:grid-cols-5 lg:gap-20">
            {/* Contact Info */}
            <div className="space-y-8 lg:col-span-2">
              {CONTACT_INFO.map((info, i) => (
                <motion.div
                  key={info.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="flex gap-4"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-border/50 bg-surface text-lg">
                    {info.icon}
                  </span>
                  <div>
                    <h4 className="font-sans text-sm font-medium text-text-primary">
                      {info.title}
                    </h4>
                    {info.lines.map((line) => (
                      <p key={line} className="text-sm text-text-muted">
                        {line}
                      </p>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-3"
            >
              <div className="rounded-2xl border border-border/50 bg-surface p-8 md:p-10">
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center py-16 text-center"
                  >
                    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gold/10 ring-1 ring-gold/30">
                      <span className="text-3xl text-gold">✓</span>
                    </div>
                    <h3 className="mt-6 font-serif text-2xl font-medium text-text-primary">
                      Mesajınız Alındı
                    </h3>
                    <p className="mt-3 max-w-md text-sm text-text-secondary">
                      En kısa sürede sizinle iletişime geçeceğiz. Bu arada
                      portföyümüzü inceleyebilirsiniz.
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="mt-8 rounded-full border border-gold/30 px-6 py-2.5 text-sm text-gold transition-all hover:bg-gold hover:text-black"
                    >
                      Yeni Mesaj Gönder
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid gap-6 sm:grid-cols-2">
                      <div>
                        <label className="mb-2 block text-xs tracking-[0.2em] text-text-muted uppercase">
                          Ad Soyad *
                        </label>
                        <input
                          type="text"
                          required
                          value={formState.name}
                          onChange={(e) =>
                            setFormState({ ...formState, name: e.target.value })
                          }
                          className="w-full border-b border-border bg-transparent py-3 text-sm text-text-primary outline-none transition-colors placeholder:text-text-muted/40 focus:border-gold/50"
                          placeholder="Adınız Soyadınız"
                        />
                      </div>
                      <div>
                        <label className="mb-2 block text-xs tracking-[0.2em] text-text-muted uppercase">
                          E-posta *
                        </label>
                        <input
                          type="email"
                          required
                          value={formState.email}
                          onChange={(e) =>
                            setFormState({ ...formState, email: e.target.value })
                          }
                          className="w-full border-b border-border bg-transparent py-3 text-sm text-text-primary outline-none transition-colors placeholder:text-text-muted/40 focus:border-gold/50"
                          placeholder="ornek@email.com"
                        />
                      </div>
                    </div>
                    <div className="grid gap-6 sm:grid-cols-2">
                      <div>
                        <label className="mb-2 block text-xs tracking-[0.2em] text-text-muted uppercase">
                          Telefon
                        </label>
                        <input
                          type="tel"
                          value={formState.phone}
                          onChange={(e) =>
                            setFormState({ ...formState, phone: e.target.value })
                          }
                          className="w-full border-b border-border bg-transparent py-3 text-sm text-text-primary outline-none transition-colors placeholder:text-text-muted/40 focus:border-gold/50"
                          placeholder="+90 (___) ___ __ __"
                        />
                      </div>
                      <div>
                        <label className="mb-2 block text-xs tracking-[0.2em] text-text-muted uppercase">
                          Konu *
                        </label>
                        <select
                          required
                          value={formState.subject}
                          onChange={(e) =>
                            setFormState({ ...formState, subject: e.target.value })
                          }
                          className="w-full border-b border-border bg-transparent py-3 text-sm text-text-primary outline-none transition-colors focus:border-gold/50"
                        >
                          <option value="" className="bg-black">
                            Seçiniz
                          </option>
                          <option value="Mimari Tasarım" className="bg-black">
                            Mimari Tasarım
                          </option>
                          <option value="İç Mimari" className="bg-black">
                            İç Mimari
                          </option>
                          <option value="Peyzaj" className="bg-black">
                            Peyzaj Mimarisi
                          </option>
                          <option value="Restorasyon" className="bg-black">
                            Restorasyon
                          </option>
                          <option value="Danışmanlık" className="bg-black">
                            Danışmanlık
                          </option>
                          <option value="Diğer" className="bg-black">
                            Diğer
                          </option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="mb-2 block text-xs tracking-[0.2em] text-text-muted uppercase">
                        Mesajınız *
                      </label>
                      <textarea
                        required
                        rows={5}
                        value={formState.message}
                        onChange={(e) =>
                          setFormState({ ...formState, message: e.target.value })
                        }
                        className="w-full border-b border-border bg-transparent py-3 text-sm text-text-primary outline-none transition-colors placeholder:text-text-muted/40 focus:border-gold/50 resize-none"
                        placeholder="Projenizi kısaca anlatın..."
                      />
                    </div>

                    {/* KVKK Checkbox */}
                    <div className="flex items-start gap-3">
                      <input
                        type="checkbox"
                        required
                        id="kvkk"
                        className="mt-1 h-4 w-4 rounded border-border bg-transparent accent-gold"
                      />
                      <label htmlFor="kvkk" className="text-xs text-text-muted">
                        Kişisel verilerimin işlenmesine ilişkin{' '}
                        <a href="#" className="text-gold underline">
                          Aydınlatma Metni
                        </a>
                        &apos;ni okudum ve anladım. KVKK kapsamında kişisel
                        verilerimin işlenmesini kabul ediyorum.
                      </label>
                    </div>

                    <button
                      type="submit"
                      className="group w-full rounded-full bg-gold py-4 text-sm font-medium text-black transition-all duration-500 hover:shadow-[0_0_40px_rgba(201,169,110,0.3)]"
                    >
                      <span className="inline-flex items-center gap-2">
                        Gönder
                        <span className="transition-transform duration-500 group-hover:translate-x-1">
                          →
                        </span>
                      </span>
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}

'use client';
import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const STATS = [
  {
    value: 150,
    suffix: '+',
    label: 'Tamamlanan Proje',
    prefix: '',
  },
  {
    value: 25,
    suffix: '+',
    label: 'Yıllık Deneyim',
    prefix: '',
  },
  {
    value: 12,
    suffix: '',
    label: 'Uluslararası Ödül',
    prefix: '',
  },
  {
    value: 98,
    suffix: '%',
    label: 'Müşteri Memnuniyeti',
    prefix: '',
  },
];

function AnimatedCounter({
  value,
  suffix,
  prefix,
  label,
  inView,
}: {
  value: number;
  suffix: string;
  prefix: string;
  label: string;
  inView: boolean;
}) {
  const [count, setCount] = useState(0);
  const counterRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!inView) return;

    const obj = { val: 0 };
    gsap.to(obj, {
      val: value,
      duration: 2.5,
      ease: 'power3.out',
      onUpdate: () => {
        setCount(Math.floor(obj.val));
      },
    });
  }, [inView, value]);

  return (
    <div className="text-center">
      <div className="font-serif text-4xl font-semibold text-text-primary md:text-5xl lg:text-6xl">
        {prefix}
        <span ref={counterRef}>{count}</span>
        <span className="text-gold">{suffix}</span>
      </div>
      <p className="mt-2 text-sm text-text-muted">{label}</p>
    </div>
  );
}

export default function StatsCounter() {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const trigger = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top bottom-=100',
      onEnter: () => setInView(true),
    });

    return () => trigger.kill();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-black py-20 lg:py-28"
    >
      {/* Background gold glow */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 h-[400px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/3 blur-[120px]" />

      <div className="relative mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 md:gap-12">
          {STATS.map((stat) => (
            <AnimatedCounter
              key={stat.label}
              value={stat.value}
              suffix={stat.suffix}
              prefix={stat.prefix}
              label={stat.label}
              inView={inView}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

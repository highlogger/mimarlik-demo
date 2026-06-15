'use client';
import { motion } from 'framer-motion';

interface SectionHeadingProps {
  label?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
}

export default function SectionHeading({
  label,
  title,
  subtitle,
  align = 'center',
  className = '',
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`${align === 'center' ? 'text-center' : 'text-left'} ${className}`}
    >
      {label && (
        <span className="mb-4 inline-block text-xs tracking-[0.3em] text-gold uppercase">
          {label}
        </span>
      )}
      <h2 className="display-md">{title}</h2>
      {subtitle && (
        <p className="mt-4 max-w-2xl text-base font-light text-text-secondary mx-auto">
          {subtitle}
        </p>
      )}
      <div
        className={`mt-6 h-px w-16 bg-gradient-to-r from-gold/60 to-transparent ${
          align === 'center' ? 'mx-auto' : ''
        }`}
      />
    </motion.div>
  );
}

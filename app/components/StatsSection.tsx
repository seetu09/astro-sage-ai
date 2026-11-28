'use client';

import { useLanguage } from '@/app/context/LanguageContext';
import { motion } from 'framer-motion';
import { CheckCircle, Calculator, Shield, Globe } from 'lucide-react';

const stats = [
  {
    icon: CheckCircle,
    value: '170+',
    labelKey: 'tests',
  },
  {
    icon: Calculator,
    value: 'Deterministic',
    labelKey: 'vedicMath',
  },
  {
    icon: Shield,
    value: '100%',
    labelKey: 'privateData',
  },
  {
    icon: Globe,
    value: '2',
    labelKey: 'languages',
  },
];

export default function StatsSection() {
  const { t, language } = useLanguage();

  return (
    <section className="w-full py-16 px-4 md:px-8 bg-[var(--bg-secondary)]/50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center p-6"
            >
              <div className="w-12 h-12 rounded-xl bg-[var(--accent)]/10 flex items-center justify-center mx-auto mb-3">
                <stat.icon className="w-6 h-6 text-[var(--accent)]" />
              </div>
              <p className="text-3xl md:text-4xl font-bold text-[var(--accent)] mb-1">
                {stat.value}
              </p>
              <p className="text-sm text-[var(--text-secondary)]">
                {t.stats[stat.labelKey as keyof typeof t.stats]}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

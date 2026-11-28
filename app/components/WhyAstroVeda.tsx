'use client';

import { useLanguage } from '@/app/context/LanguageContext';
import { motion } from 'framer-motion';
import { Shield, Brain, CheckCircle2, Globe2 } from 'lucide-react';

const items = [
  {
    icon: Shield,
    titleKey: 'why.deterministic.title',
    descKey: 'why.deterministic.desc',
  },
  {
    icon: Brain,
    titleKey: 'why.aiVedic.title',
    descKey: 'why.aiVedic.desc',
  },
  {
    icon: CheckCircle2,
    titleKey: 'why.private.title',
    descKey: 'why.private.desc',
  },
  {
    icon: Globe2,
    titleKey: 'why.bilingual.title',
    descKey: 'why.bilingual.desc',
  },
];

export default function WhyAstroVeda() {
  const { t, language } = useLanguage();

  // Explicit, fail-safe lookup - no TypeScript casting
  // Direct explicit object lookup that returns the exact strings from t.why based on the feature key
  const whyLookup = {
    'why.deterministic.title': t.why.deterministic.title,
    'why.deterministic.desc': t.why.deterministic.desc,
    'why.aiVedic.title': t.why.aiVedic.title,
    'why.aiVedic.desc': t.why.aiVedic.desc,
    'why.private.title': t.why.private.title,
    'why.private.desc': t.why.private.desc,
    'why.bilingual.title': t.why.bilingual.title,
    'why.bilingual.desc': t.why.bilingual.desc,
  };

  function getWhyText(key: string, type: 'title' | 'desc'): string {
    switch (key) {
      case 'why.deterministic.title':
        return t.why.deterministic.title || 'Missing Text';
      case 'why.deterministic.desc':
        return t.why.deterministic.desc || 'Missing Text';
      case 'why.aiVedic.title':
        return t.why.aiVedic.title || 'Missing Text';
      case 'why.aiVedic.desc':
        return t.why.aiVedic.desc || 'Missing Text';
      case 'why.private.title':
        return t.why.private.title || 'Missing Text';
      case 'why.private.desc':
        return t.why.private.desc || 'Missing Text';
      case 'why.bilingual.title':
        return t.why.bilingual.title || 'Missing Text';
      case 'why.bilingual.desc':
        return t.why.bilingual.desc || 'Missing Text';
      default:
        return 'Missing Text';
    }
  }

  return (
    <section className="w-full py-20 px-4 md:px-8 bg-[var(--bg-secondary)]/30">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-4">
            {language === 'en' ? 'Why AstroVeda' : 'अस्ट्रोवेद क्यों'}
          </h2>
          <p className="text-[var(--text-secondary)] text-lg max-w-2xl mx-auto">
            {language === 'en'
              ? 'Honest astrology, no fabricated social proof — just real Vedic math and AI you can trust.'
              : 'ईमानदार ज्योतिष, कोई fabricated सामाजिक प्रमाण नहीं — सिर्फ़ वास्तविक वैदिक गणित और AI जिस पर आप भरोसा कर सकते हैं।'}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {items.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="relative"
            >
              <div className="astro-card text-center p-6">
                <div className="w-12 h-12 rounded-2xl bg-[var(--accent)]/10 flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-6 h-6 text-[var(--accent)]" />
                </div>
                <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-3">
                  {getWhyText(item.titleKey, 'title')}
                </h3>
                <p className="text-[var(--text-secondary)] text-sm leading-relaxed">
                  {getWhyText(item.descKey, 'desc')}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

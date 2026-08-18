import React from 'react';
import { motion } from 'framer-motion';
import {
  BadgeCheckIcon,
  SparklesIcon,
  BotIcon,
  CloudIcon } from
'lucide-react';
import { Section } from './Section';
import { certifications } from '../data/portfolio';

const iconMap = {
  sparkles: SparklesIcon,
  bot: BotIcon,
  cloud: CloudIcon
};

export function Certifications() {
  return (
    <Section
      id="certifications"
      eyebrow="Certifications"
      title="Continuous learning"
      description="Programs and simulations that sharpened my analytics, automation and AI fundamentals.">
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {certifications.map((cert, i) => {
          const Icon = iconMap[cert.icon];
          return (
            <motion.article
              key={cert.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className="glass gradient-border group relative overflow-hidden rounded-3xl p-7 transition-shadow hover:shadow-2xl hover:shadow-brand-600/15">
              
              <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-brand-500/10 blur-2xl transition-opacity duration-500 group-hover:opacity-100 dark:bg-brand-400/10" />

              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-600/10 text-brand-600 transition-transform duration-300 group-hover:scale-110 dark:bg-brand-500/15 dark:text-brand-300">
                <Icon className="h-6 w-6" />
              </span>

              <h3 className="mt-5 font-display text-base font-bold leading-snug text-slate-900 dark:text-white">
                {cert.title}
              </h3>

              <span className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700 dark:border-brand-500/30 dark:bg-brand-500/10 dark:text-brand-300">
                <BadgeCheckIcon className="h-3.5 w-3.5" />
                {cert.issuer}
              </span>

              <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {cert.description}
              </p>
            </motion.article>);

        })}
      </div>
    </Section>);

}
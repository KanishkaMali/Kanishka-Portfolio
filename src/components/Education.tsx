import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCapIcon, CalendarIcon, AwardIcon } from 'lucide-react';
import { Section } from './Section';
import { education } from '../data/portfolio';

export function Education() {
  return (
    <Section
      id="education"
      eyebrow="Education"
      title="Academic background"
      description="An engineering foundation in electronics and computer technology, with a consistent focus on data and programming.">
      
      <div className="grid gap-5 md:grid-cols-2">
        {education.map((item, i) =>
        <motion.article
          key={item.school}
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55, delay: i * 0.1 }}
          whileHover={{ y: -6 }}
          className="glass gradient-border rounded-3xl p-7 transition-shadow hover:shadow-xl hover:shadow-brand-600/10">
          
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-600/10 text-brand-600 dark:bg-brand-500/15 dark:text-brand-300">
              <GraduationCapIcon className="h-6 w-6" />
            </span>
            <h3 className="mt-5 font-display text-lg font-bold leading-snug text-slate-900 dark:text-white">
              {item.school}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {item.degree}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white/70 px-3 py-1 text-xs font-medium text-slate-500 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-400">
                <CalendarIcon className="h-3.5 w-3.5" />
                {item.period}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700 dark:border-brand-500/30 dark:bg-brand-500/10 dark:text-brand-300">
                <AwardIcon className="h-3.5 w-3.5" />
                {item.score}
              </span>
            </div>
          </motion.article>
        )}
      </div>
    </Section>);

}
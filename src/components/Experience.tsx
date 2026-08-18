import React from 'react';
import { motion } from 'framer-motion';
import { BriefcaseIcon, CalendarIcon, CheckIcon } from 'lucide-react';
import { Section } from './Section';
import { experience } from '../data/portfolio';

export function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title="Where I've applied my skills"
      description="Internships and training programs focused on data processing, automation and backend fundamentals.">
      
      <ol className="relative space-y-6 border-l border-slate-200 pl-6 sm:pl-10 dark:border-slate-700">
        {experience.map((job, i) =>
        <motion.li
          key={job.role}
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55, delay: i * 0.1 }}
          className="relative">
          
            <span className="absolute -left-[34px] top-6 flex h-7 w-7 items-center justify-center rounded-full border-4 border-white bg-brand-600 text-white shadow-md sm:-left-[54px] dark:border-slate-900">
              <BriefcaseIcon className="h-3 w-3" />
            </span>
            <motion.div
            whileHover={{ y: -4 }}
            className="glass gradient-border rounded-3xl p-6 transition-shadow hover:shadow-xl hover:shadow-brand-600/10 sm:p-7">
            
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    {job.role}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-brand-600 dark:text-brand-400">
                    {job.company}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white/70 px-3 py-1 text-xs font-medium text-slate-500 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-400">
                  <CalendarIcon className="h-3.5 w-3.5" />
                  {job.period}
                </span>
              </div>
              <ul className="mt-5 space-y-2.5">
                {job.points.map((point) =>
              <li key={point} className="flex gap-3">
                    <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-600 dark:text-brand-400" />
                    <span className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {point}
                    </span>
                  </li>
              )}
              </ul>
            </motion.div>
          </motion.li>
        )}
      </ol>
    </Section>);

}
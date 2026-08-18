import React from 'react';
import { motion } from 'framer-motion';
import {
  CodeIcon,
  BarChart3Icon,
  DatabaseIcon,
  WrenchIcon,
  LightbulbIcon } from
'lucide-react';
import { Section } from './Section';
import { skillGroups } from '../data/portfolio';

const iconMap = {
  code: CodeIcon,
  chart: BarChart3Icon,
  database: DatabaseIcon,
  tools: WrenchIcon,
  concepts: LightbulbIcon
};

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title="Tools and techniques I work with"
      description="Grouped by discipline — from core programming to the analytics concepts behind every dashboard.">
      
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, gi) => {
          const Icon = iconMap[group.icon];
          return (
            <motion.div
              key={group.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: gi * 0.08 }}
              whileHover={{ y: -6 }}
              className={`glass gradient-border rounded-3xl p-6 transition-shadow hover:shadow-xl hover:shadow-brand-600/10 ${
              group.name === 'Concepts' ? 'lg:col-span-2' : ''}`
              }>
              
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-600/10 text-brand-600 dark:bg-brand-500/15 dark:text-brand-300">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                  {group.name}
                </h3>
              </div>

              <ul
                className={`mt-6 gap-x-8 gap-y-5 ${
                group.name === 'Concepts' ? 'grid sm:grid-cols-2' : 'space-y-5'}`
                }>
                
                {group.skills.map((skill, si) =>
                <li key={skill.name}>
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
                        {skill.name}
                      </span>
                      <span className="text-xs font-semibold text-brand-600 dark:text-brand-400">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-slate-700/70">
                      <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 1,
                        delay: 0.15 + si * 0.06,
                        ease: [0.22, 1, 0.36, 1]
                      }}
                      className="h-full rounded-full bg-brand-600 dark:bg-brand-500" />
                    
                    </div>
                  </li>
                )}
              </ul>
            </motion.div>);

        })}
      </div>
    </Section>);

}
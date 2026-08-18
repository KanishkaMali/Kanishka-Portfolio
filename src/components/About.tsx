import React from 'react';
import { motion } from 'framer-motion';
import {
  BrainCircuitIcon,
  LineChartIcon,
  TargetIcon,
  DatabaseZapIcon } from
'lucide-react';
import { Section } from './Section';
import { profile } from '../data/portfolio';

const highlights = [
{
  icon: LineChartIcon,
  title: 'Insight Driven',
  text: 'Turning raw, messy datasets into clear stories that guide business decisions.'
},
{
  icon: DatabaseZapIcon,
  title: 'Clean Data First',
  text: 'Careful cleaning, validation and structuring so every report can be trusted.'
},
{
  icon: BrainCircuitIcon,
  title: 'Automation Mindset',
  text: 'Python automation to remove repetitive work and speed up reporting cycles.'
},
{
  icon: TargetIcon,
  title: 'Business Focused',
  text: 'Dashboards designed around the KPIs stakeholders actually act on.'
}];


export function About() {
  return (
    <Section
      id="about"
      eyebrow="About"
      title="Analyst by training, problem solver by habit">
      
      <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="glass gradient-border rounded-3xl p-7 sm:p-9">
          
          <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {profile.about}
          </p>
          <div className="mt-7 rounded-2xl border border-brand-100 bg-brand-50/70 p-5 dark:border-brand-500/20 dark:bg-brand-500/10">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-brand-700 dark:text-brand-300">
              Objective
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {profile.objective}
            </p>
          </div>
          <dl className="mt-7 grid gap-4 sm:grid-cols-2">
            {[
            ['Email', profile.email],
            ['Phone', profile.phone],
            ['Location', profile.location],
            ['Availability', 'Immediate joiner']].
            map(([label, value]) =>
            <div key={label}>
                <dt className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  {label}
                </dt>
                <dd className="mt-1 break-words text-sm font-medium text-slate-700 dark:text-slate-200">
                  {value}
                </dd>
              </div>
            )}
          </dl>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2">
          {highlights.map((item, i) =>
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            whileHover={{ y: -6 }}
            className="glass gradient-border rounded-3xl p-6 transition-shadow hover:shadow-xl hover:shadow-brand-600/10">
            
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-600/10 text-brand-600 dark:bg-brand-500/15 dark:text-brand-300">
                <item.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-display text-base font-bold text-slate-900 dark:text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {item.text}
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </Section>);

}
import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRightIcon,
  DownloadIcon,
  GithubIcon,
  LinkedinIcon,
  MailIcon,
  MapPinIcon,
  SparklesIcon } from
'lucide-react';
import { profile, marqueeSkills } from '../data/portfolio';

const stats = [
{ value: '3+', label: 'Internships' },
{ value: '3', label: 'Analytics Projects' },
{ value: '3', label: 'Certifications' }];


export function Hero() {
  return (
    <section
      id="home"
      className="relative w-full overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-24">
      
      {/* Background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-32 -left-24 h-96 w-96 rounded-full bg-brand-300/30 blur-3xl dark:bg-brand-600/20" />
        <div className="absolute top-24 right-0 h-80 w-80 rounded-full bg-sky-200/40 blur-3xl dark:bg-sky-500/10" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(37,99,235,0.12)_1px,transparent_0)] [background-size:28px_28px] opacity-60 dark:opacity-25" />
      </div>

      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.15fr_0.85fr]">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
          
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white/70 px-3.5 py-1.5 text-xs font-semibold text-brand-700 shadow-sm backdrop-blur dark:border-brand-500/30 dark:bg-brand-500/10 dark:text-brand-300">
            <SparklesIcon className="h-3.5 w-3.5" />
            Open to Data Analyst roles
          </span>

          <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-900 sm:text-6xl dark:text-white">
            Hi, I'm{' '}
            <span className="relative whitespace-nowrap text-brand-600 dark:text-brand-400">
              Kanishka Mali
              <svg
                aria-hidden="true"
                viewBox="0 0 300 12"
                className="absolute -bottom-1.5 left-0 h-3 w-full text-brand-300 dark:text-brand-500/60"
                preserveAspectRatio="none">
                
                <motion.path
                  d="M2 8 C 60 2, 120 12, 298 4"
                  stroke="currentColor"
                  strokeWidth="4"
                  fill="none"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.1, delay: 0.5, ease: 'easeInOut' }} />
                
              </svg>
            </span>
          </h1>

          <p className="mt-6 font-display text-base font-semibold text-slate-700 sm:text-lg dark:text-slate-200">
            {profile.role}
          </p>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-400">
            {profile.heroDescription}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="ripple group inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition-all hover:-translate-y-0.5 hover:bg-brand-700 hover:shadow-brand-600/40">
              
              View Projects
              <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href={profile.resume}
              download="Kanishka-Mali-Resume"
              target="_blank"
              rel="noreferrer"
              className="ripple inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-6 py-3 text-sm font-semibold text-slate-800 backdrop-blur transition-all hover:-translate-y-0.5 hover:border-brand-300 hover:text-brand-700 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-100 dark:hover:border-brand-500/50 dark:hover:text-brand-300">
              
              <DownloadIcon className="h-4 w-4" />
              Download Resume
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {[
            { href: profile.github, icon: GithubIcon, label: 'GitHub' },
            { href: profile.linkedin, icon: LinkedinIcon, label: 'LinkedIn' },
            { href: `mailto:${profile.email}`, icon: MailIcon, label: 'Email' }].
            map(({ href, icon: Icon, label }) =>
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white/80 text-slate-600 transition-all hover:-translate-y-0.5 hover:border-brand-300 hover:text-brand-600 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:border-brand-500/50 dark:hover:text-brand-300">
              
                <Icon className="h-[18px] w-[18px]" />
              </a>
            )}
            <span className="ml-1 inline-flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
              <MapPinIcon className="h-4 w-4" />
              {profile.location}
            </span>
          </div>

          <dl className="mt-10 grid max-w-md grid-cols-3 gap-4">
            {stats.map((s, i) =>
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.1, duration: 0.5 }}
              className="glass rounded-2xl px-4 py-3">
              
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-2xl font-bold text-brand-600 dark:text-brand-400">
                  {s.value}
                </dd>
                <dd className="mt-0.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                  {s.label}
                </dd>
              </motion.div>
            )}
          </dl>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-sm">
          
          <div className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-brand-500/10 blur-2xl" />
          <div className="glass overflow-hidden rounded-[2rem] p-3">
            <img
              src={profile.photo}
              alt="Portrait of Kanishka Mali"
              className="h-full w-full rounded-[1.5rem] object-cover" />
            
          </div>
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="glass absolute -bottom-5 -left-4 rounded-2xl px-4 py-3 sm:-left-8">
            
            <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
              Power BI · Excel
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Dashboards & reporting
            </p>
          </motion.div>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="glass absolute -top-5 -right-3 rounded-2xl px-4 py-3">
            
            <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
              Python · SQL
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Analysis & automation
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* Floating tech marquee */}
      <div className="relative mt-16 overflow-hidden border-y border-slate-200/70 py-4 dark:border-slate-800">
        <div className="flex w-max animate-marquee gap-3">
          {[...marqueeSkills, ...marqueeSkills].map((skill, i) =>
          <span
            key={`${skill}-${i}`}
            className="rounded-full border border-slate-200 bg-white/70 px-4 py-1.5 text-sm font-medium text-slate-600 backdrop-blur dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-300">
            
              {skill}
            </span>
          )}
        </div>
      </div>
    </section>);

}
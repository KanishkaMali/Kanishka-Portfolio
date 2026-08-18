import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MoonIcon,
  SunIcon,
  MenuIcon,
  XIcon,
  DownloadIcon } from
'lucide-react';
import { navLinks, profile } from '../data/portfolio';

type NavbarProps = {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
};

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('#home');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks.
    map((l) => document.querySelector(l.href)).
    filter(Boolean) as Element[];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.
        filter((e) => e.isIntersecting).
        sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(`#${visible.target.id}`);
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: [0, 0.25, 0.5, 1] }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`transition-all duration-300 ${
        scrolled ?
        'glass border-b border-white/60 dark:border-slate-700/50' :
        'bg-transparent'}`
        }>
        
        <nav
          aria-label="Main navigation"
          className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 sm:px-8">
          
          <a
            href="#home"
            className="group flex items-center gap-2 font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white">
            
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-sm font-bold text-white shadow-lg shadow-brand-600/25 transition-transform group-hover:scale-105">
              KM
            </span>
            <span className="hidden sm:inline">Kanishka</span>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) =>
            <li key={link.href}>
                <a
                href={link.href}
                className={`relative rounded-full px-3 py-2 text-sm font-medium transition-colors ${
                active === link.href ?
                'text-brand-700 dark:text-brand-300' :
                'text-slate-600 hover:text-brand-700 dark:text-slate-400 dark:hover:text-brand-300'}`
                }>
                
                  {active === link.href &&
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 -z-10 rounded-full bg-brand-50 dark:bg-brand-500/10"
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }} />

                }
                  {link.label}
                </a>
              </li>
            )}
          </ul>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white/70 text-slate-600 transition-all hover:border-brand-300 hover:text-brand-600 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:border-brand-500/50 dark:hover:text-brand-300">
              
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={theme}
                  initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
                  transition={{ duration: 0.22 }}>
                  
                  {theme === 'dark' ?
                  <SunIcon className="h-[18px] w-[18px]" /> :

                  <MoonIcon className="h-[18px] w-[18px]" />
                  }
                </motion.span>
              </AnimatePresence>
            </button>

            <a
              href={profile.resume}
              download="Kanishka-Mali-Resume"
              target="_blank"
              rel="noreferrer"
              className="ripple hidden items-center gap-2 rounded-full bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition-all hover:bg-brand-700 hover:shadow-brand-600/40 sm:inline-flex">
              
              <DownloadIcon className="h-4 w-4" />
              Resume
            </a>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={open}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white/70 text-slate-700 lg:hidden dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200">
              
              {open ? <XIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </div>

      <AnimatePresence>
        {open &&
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.22 }}
          className="glass mx-4 mt-2 rounded-2xl p-3 lg:hidden">
          
            <ul className="grid gap-1">
              {navLinks.map((link) =>
            <li key={link.href}>
                  <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-brand-50 hover:text-brand-700 dark:text-slate-300 dark:hover:bg-brand-500/10 dark:hover:text-brand-300">
                
                    {link.label}
                  </a>
                </li>
            )}
              <li>
                <a
                href={profile.resume}
                download="Kanishk_Mali_Resume_"
                target="_blank"
                rel="noreferrer"
                className="mt-1 flex items-center justify-center gap-2 rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white">
                
                  <DownloadIcon className="h-4 w-4" />
                  Download Resume
                </a>
              </li>
            </ul>
          </motion.div>
        }
      </AnimatePresence>
    </header>);

}
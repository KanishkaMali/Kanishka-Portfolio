import React from 'react';
import { GithubIcon, LinkedinIcon, MailIcon, ArrowUpIcon } from 'lucide-react';
import { profile, navLinks } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="border-t border-slate-200/80 py-12 dark:border-slate-800">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-5 sm:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-display text-lg font-bold text-slate-900 dark:text-white">
              {profile.name}
            </p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              {profile.role}
            </p>
          </div>
          <div className="flex gap-3">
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
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition-all hover:-translate-y-0.5 hover:border-brand-300 hover:text-brand-600 dark:border-slate-700 dark:text-slate-300 dark:hover:border-brand-500/50 dark:hover:text-brand-300">
              
                <Icon className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>

        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {navLinks.map((l) =>
            <li key={l.href}>
                <a
                href={l.href}
                className="text-sm text-slate-500 transition-colors hover:text-brand-600 dark:text-slate-400 dark:hover:text-brand-300">
                
                  {l.label}
                </a>
              </li>
            )}
          </ul>
        </nav>

        <div className="flex flex-col gap-4 border-t border-slate-200/80 pt-6 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
          <p className="text-xs text-slate-400 dark:text-slate-500">
            © {new Date().getFullYear()} {profile.name}. Built with React, Tailwind CSS
            and Framer Motion.
          </p>
          <a
            href="#home"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-600 transition-colors hover:text-brand-700 dark:text-brand-400">
            
            Back to top
            <ArrowUpIcon className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>);

}
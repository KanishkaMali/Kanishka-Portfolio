import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  MailIcon,
  PhoneIcon,
  MapPinIcon,
  GithubIcon,
  LinkedinIcon,
  SendIcon,
  CheckCircle2Icon,
  Loader2Icon,
  AlertCircleIcon } from
'lucide-react';
import { Section } from './Section';
import { profile } from '../data/portfolio';

type Status = 'idle' | 'loading' | 'success' | 'error';

export function Contact() {
  const [status, setStatus] = useState<Status>('idle');
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus('error');
      return;
    }

    setStatus('loading');
    const subject = `Portfolio enquiry from ${form.name.trim()}`;
    const body = `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`;
    const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    window.setTimeout(() => {
      window.location.href = mailto;
      setStatus('success');
      setForm({ name: '', email: '', message: '' });
    }, 500);
  };

  const details = [
  { icon: MailIcon, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { icon: PhoneIcon, label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}` },
  { icon: MapPinIcon, label: 'Location', value: profile.location }];


  const inputClass =
  'w-full rounded-2xl border border-slate-200 bg-white/80 px-4 py-3 text-sm text-slate-800 placeholder-slate-400 outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-100 dark:placeholder-slate-500';

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let's build something data-driven"
      description="Open to Data Analyst and Python Developer opportunities, internships and collaborations.">
      
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55 }}
          className="glass gradient-border rounded-3xl p-7">
          
          <ul className="space-y-5">
            {details.map((d) =>
            <li key={d.label} className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-600/10 text-brand-600 dark:bg-brand-500/15 dark:text-brand-300">
                  <d.icon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                    {d.label}
                  </p>
                  {d.href ?
                <a
                  href={d.href}
                  className="break-words text-sm font-medium text-slate-700 transition-colors hover:text-brand-600 dark:text-slate-200 dark:hover:text-brand-300">
                  
                      {d.value}
                    </a> :

                <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
                      {d.value}
                    </p>
                }
                </div>
              </li>
            )}
          </ul>

          <div className="mt-7 flex gap-3">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="ripple inline-flex flex-1 items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white/80 px-4 py-3 text-sm font-semibold text-slate-800 transition-all hover:-translate-y-0.5 hover:border-brand-300 hover:text-brand-700 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-100 dark:hover:border-brand-500/50">
              
              <GithubIcon className="h-4 w-4" />
              GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="ripple inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-brand-600 px-4 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-brand-700">
              
              <LinkedinIcon className="h-4 w-4" />
              LinkedIn
            </a>
          </div>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          noValidate
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="glass gradient-border rounded-3xl p-7">
          
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Name
              </label>
              <input
                id="name"
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Your name"
                className={inputClass} />
              
            </div>
            <div>
              <label htmlFor="email" className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@company.com"
                className={inputClass} />
              
            </div>
          </div>
          <div className="mt-4">
            <label htmlFor="message" className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Message
            </label>
            <textarea
              id="message"
              rows={5}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Tell me about the role or project..."
              className={`${inputClass} resize-none`} />
            
          </div>
          <p className="mt-3 text-xs text-slate-400 dark:text-slate-500">
            Messages are delivered straight to {profile.email}.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-4">
            <button
              type="submit"
              disabled={status === 'loading'}
              className="ripple inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition-all hover:-translate-y-0.5 hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-70">
              
              {status === 'loading' ?
              <Loader2Icon className="h-4 w-4 animate-spin" /> :

              <SendIcon className="h-4 w-4" />
              }
              {status === 'loading' ? 'Sending...' : 'Send Message'}
            </button>

            {status === 'success' &&
            <span role="status" className="inline-flex items-center gap-2 text-sm font-medium text-emerald-600 dark:text-emerald-400">
                <CheckCircle2Icon className="h-4 w-4" />
                Your email app is opening — hit send and it lands in my inbox.
              </span>
            }
            {status === 'error' &&
            <span role="alert" className="inline-flex items-center gap-2 text-sm font-medium text-rose-600 dark:text-rose-400">
                <AlertCircleIcon className="h-4 w-4" />
                Please fill in all fields.
              </span>
            }
          </div>
        </motion.form>
      </div>
    </Section>);

}
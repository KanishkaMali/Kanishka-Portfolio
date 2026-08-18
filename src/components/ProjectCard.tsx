import React from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2Icon,
  SparkleIcon,
  GithubIcon,
  ExternalLinkIcon,
} from 'lucide-react';
import type { Project } from '../data/portfolio';

type ProjectCardProps = {
  project: Project;
  index: number;
};

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{
        duration: 0.65,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -8 }}
      className="glass gradient-border group grid overflow-hidden rounded-3xl transition-shadow duration-300 hover:shadow-2xl hover:shadow-brand-600/15 lg:grid-cols-[0.95fr_1.05fr]"
    >
      {/* Project Image */}
      <div className="relative overflow-hidden bg-slate-100 dark:bg-slate-800">
        <img
          src={project.image}
          alt={`${project.title} preview`}
          loading="lazy"
          className="h-64 w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04] lg:h-full"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

        <span className="absolute left-4 top-4 rounded-full border border-white/60 bg-white/85 px-3 py-1 text-xs font-semibold text-brand-700 backdrop-blur dark:border-slate-700 dark:bg-slate-900/80 dark:text-brand-300">
          {project.category}
        </span>
      </div>

      {/* Project Details */}
      <div className="p-6 sm:p-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          
          <h3 className="font-display text-xl font-bold leading-snug text-slate-900 dark:text-white">
            {project.title}
          </h3>

          {/* GitHub Button */}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit shrink-0 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-400 hover:text-brand-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-brand-400 dark:hover:text-brand-400"
            >
              <GithubIcon className="h-4 w-4" />
              GitHub
              <ExternalLinkIcon className="h-3 w-3" />
            </a>
          )}
        </div>

        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {project.description}
        </p>

        {/* Technologies */}
        <div className="mt-5">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
            Technologies Used
          </h4>

          <div className="mt-3 flex flex-wrap gap-2">
            {project.technologies.map((tech, i) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.3,
                  delay: 0.1 + i * 0.03,
                }}
                whileHover={{ y: -3 }}
                className="cursor-default rounded-full border border-brand-100 bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700 transition-colors hover:border-brand-300 dark:border-brand-500/20 dark:bg-brand-500/10 dark:text-brand-300"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </div>

        {/* Contribution + Features */}
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          
          {/* Contribution */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              My Contribution
            </h4>

            <ul className="mt-3 space-y-2">
              {project.contributions.map((c) => (
                <li key={c} className="flex gap-2">
                  <CheckCircle2Icon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-600 dark:text-brand-400" />

                  <span className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {c}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Features */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Features
            </h4>

            <ul className="mt-3 space-y-2">
              {project.features.map((f) => (
                <li key={f} className="flex gap-2">
                  <SparkleIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-600 dark:text-brand-400" />

                  <span className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {f}
                  </span>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </motion.article>
  );
}
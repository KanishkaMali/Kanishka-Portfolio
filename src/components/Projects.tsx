import React from 'react';
import { Section } from './Section';
import { ProjectCard } from './ProjectCard';
import { projects } from '../data/portfolio';

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="Selected analytics & engineering work"
      description="Hands-on projects covering data cleaning, dashboarding, business insight generation and computer vision.">
      
      <div className="grid gap-8">
        {projects.map((project, i) =>
        <ProjectCard key={project.id} project={project} index={i} />
        )}
      </div>
    </Section>);

}
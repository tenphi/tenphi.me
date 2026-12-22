import { tasty } from '@tenphi/tasty';
import type { ReactNode } from 'react';
import ProjectIcon, { type ProjectIconSource } from './ProjectIcon';
import Card from './ui/Card';
import Tags from './ui/Tags';

const ProjectCardEl = tasty(Card, {
  as: 'article',
  styles: {
    display: 'flex',
    flow: 'column',
    justifyContent: 'space-between',
    gap: '3.5x',
    width: 'min 0',
    '#glass-fill': {
      '': '#card',
      ':hover': '#card+#accent-surface.04',
    },
    outline: {
      '': 'none',
      ':has(a:focus-visible)': '2bw solid #focus / 2bw',
    },
    transition: '##glass-fill',

    Info: {
      display: 'flex',
      flow: 'row',
      alignItems: 'flex-start',
      gap: '2.25x',
    },
    Body: {
      display: 'flex',
      flow: 'column',
      gap: '.75x',
      width: 'min 0',
    },
    Title: {
      preset: 'h3',
      color: '#text',
    },
    // The title is the link, and its hit area is the whole card.
    TitleLink: {
      $: 'Title > a',
      color: 'inherit',
      textDecoration: 'none',
      outline: 'none',
    },
    HitArea: {
      $: 'Title > a::after',
      content: '""',
      position: 'absolute',
      inset: 0,
      radius: '$large-card-radius',
    },
    Description: {
      preset: 't2',
      color: '#text-soft',
    },
  },
  elements: {
    Info: 'div',
    Body: 'div',
    Title: 'h3',
    Description: 'p',
  },
});

export interface Project {
  id: string;
  title: string;
  href: string;
  description: string;
  tags: string[];
  icon: ProjectIconSource;
}

interface ProjectCardProps {
  project: Project;
  /** A picture of the project, above its name. */
  children?: ReactNode;
}

export default function ProjectCard({ project, children }: ProjectCardProps) {
  return (
    <ProjectCardEl>
      {children}
      <ProjectCardEl.Info>
        <ProjectIcon icon={project.icon} />
        <ProjectCardEl.Body>
          <ProjectCardEl.Title>
            <a href={project.href}>{project.title}</a>
          </ProjectCardEl.Title>
          <ProjectCardEl.Description>
            {project.description}
          </ProjectCardEl.Description>
          <Tags tags={project.tags} />
        </ProjectCardEl.Body>
      </ProjectCardEl.Info>
    </ProjectCardEl>
  );
}

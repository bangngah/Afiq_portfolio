import React from 'react';
import ProjectCards from '../components/ProjectCards.jsx';

// Update this list as each project is ready to showcase.
const projects = [
  {
    slug: 'housing-data-analytics',
    title: 'Housing Data Analytics Project',
    url: 'https://github.com/bangngah/Housing-Visualization.git',
    theme: 'lab',
    symbol: '▥',
  },
  {
    slug: 'personal-homelab',
    title: 'Personal Homelab',
    url: 'https://acute-iodine-2e5.notion.site/Homelab-for-Personal-use-73813445987683319075819938b17863?pvs=143',
    theme: 'cloud',
    symbol: '☁',
  },
  {
    slug: 'poker-tee-games',
    title: 'Poker Tee Games',
    theme: 'code',
    symbol: '♠',
  },
  {
    slug: 'upcoming-project',
    title: 'Upcoming project',
    theme: 'project-art-hidden',
    symbol: '?',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="portfolio-section" tabIndex={-1}>
      <h2>
        Projects<span className="coral">.</span>
      </h2>
      <ProjectCards items={projects} />
    </section>
  );
}

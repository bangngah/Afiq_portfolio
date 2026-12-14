import React from 'react';

export default function ProjectCards({ items }) {
  return (
    <div className="projects">
      {items.map((p, i) => {
        const Card = p.url ? 'a' : 'article';
        const linkProps = p.url
          ? { href: p.url, target: '_blank', rel: 'noopener noreferrer' }
          : {};

        return (
          <Card className="project" key={p.slug} {...linkProps}>
            <div className={`project-art ${p.theme}`} aria-hidden="true">
              <span className="art-symbol">{p.symbol}</span>
              <span className="art-number">
                {String(i + 1).padStart(2, '0')} / {p.category}
              </span>
            </div>
            <div className="project-meta">{p.category}</div>
            <h3>{p.title}</h3>
            {p.summary && <p>{p.summary}</p>}
          </Card>
        );
      })}
    </div>
  );
}

import React from 'react';
import { useCollection } from '../hooks/useCollection.js';
import CollectionState from '../components/CollectionState.jsx';

export default function Blogs() {
  const { items, loading, error } = useCollection('blogs');

  return (
    <section id="blogs" className="portfolio-section" tabIndex={-1}>
      <p className="eyebrow">NOTES ALONG THE WAY</p>
      <h2>
        Blogs<span className="coral">.</span>
      </h2>
      {loading || error || !items.length ? (
        <CollectionState
          loading={loading}
          error={error}
          empty="No posts yet."
        />
      ) : (
        items.map((post) => (
          <article key={post.slug}>
            <h3>{post.title}</h3>
            <p className="section-intro">{post.summary}</p>
          </article>
        ))
      )}
    </section>
  );
}

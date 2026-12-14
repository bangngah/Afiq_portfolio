import React from 'react';

export default function CollectionState({ loading, error, empty }) {
  return (
    <p role={error ? 'alert' : 'status'} className="section-intro">
      {loading ? 'Loading from the portfolio API…' : error || empty}
    </p>
  );
}

import { useState, useEffect } from 'react';
import { getCollection } from '../services/api.js';

// Shared loading, success, error, and cancellation behaviour for content pages.
export function useCollection(name) {
  const [state, setState] = useState({ items: [], loading: true, error: '' });
  useEffect(() => {
    const controller = new AbortController();
    setState({ items: [], loading: true, error: '' });
    getCollection(name, controller.signal)
      .then((items) => setState({ items, loading: false, error: '' }))
      .catch((error) => {
        if (error.name !== 'AbortError')
          setState({ items: [], loading: false, error: error.message });
      });
    return () => controller.abort();
  }, [name]);
  return state;
}

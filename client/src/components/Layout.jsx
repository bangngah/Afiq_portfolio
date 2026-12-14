import React, { useState, useEffect, useRef } from 'react';

const links = [
  ['about', 'About'],
  ['projects', 'Projects'],
  ['blogs', 'Blogs'],
  ['resume', 'Resume'],
  ['contact', 'Contact'],
];
const mobileQuery = '(max-width:650px)';

export default function Layout({ children }) {
  const [open, setOpen] = useState(false);
  const [mobile, setMobile] = useState(() => window.matchMedia(mobileQuery).matches);
  const menuButton = useRef(null);
  const navigation = useRef(null);
  // Read the saved theme; use dark mode when no preference exists.
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('portfolio-theme') === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });
  const [hash, setHash] = useState(() => window.location.hash);
  const activeSection = hash || (window.location.pathname === '/' ? '#about' : '');
  const sectionHref = (section) =>
    `${window.location.pathname === '/' ? '' : '/'}#${section}`;

  function closeMobileMenu() {
    if (mobile) setOpen(false);
  }
  useEffect(() => {
    const breakpoint = window.matchMedia(mobileQuery);
    const update = (event) => {
      setMobile(event.matches);
      setOpen(false);
    };
    breakpoint.addEventListener('change', update);
    return () => breakpoint.removeEventListener('change', update);
  }, []);
  // Apply and persist the selected theme.
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {}
  }, [theme]);
  // Resolve deep links once the sections are mounted. Later links scroll natively.
  useEffect(() => {
    const updateHash = () => setHash(window.location.hash);
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView({
      behavior: 'instant',
    });
    window.addEventListener('hashchange', updateHash);
    return () => window.removeEventListener('hashchange', updateHash);
  }, []);
  // Remove the keyboard listener when this component is unmounted.
  useEffect(() => {
    const close = (e) => {
      if (e.key === 'Escape' && mobile && open) {
        if (navigation.current?.contains(document.activeElement)) {
          menuButton.current?.focus();
        }
        setOpen(false);
      }
    };
    document.addEventListener('keydown', close);
    return () => document.removeEventListener('keydown', close);
  }, [mobile, open]);

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="topbar">
        <button
          className="icon-button theme-toggle"
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
        >
          <span aria-hidden="true">{theme === 'dark' ? '☀' : '☾'}</span>
        </button>
        <button
          ref={menuButton}
          className="icon-button menu-toggle"
          aria-label={open ? 'Hide navigation' : 'Show navigation'}
          aria-expanded={open}
          aria-controls="main-navigation"
          onClick={() => setOpen((visible) => !visible)}
        >
          ☰
        </button>
        <nav
          ref={navigation}
          id="main-navigation"
          className="top-nav"
          aria-label="Main navigation"
          inert={mobile && !open}
        >
          {links.map(([section, label]) => (
            <a
              key={section}
              href={sectionHref(section)}
              aria-current={activeSection === `#${section}` ? 'location' : undefined}
              className="nav-item"
              onClick={closeMobileMenu}
            >
              {label}
            </a>
          ))}
        </nav>
      </header>
      <main id="main" tabIndex={-1}>
        {children}
        <footer className="page-footer">
          <span>© {new Date().getFullYear()} Afiq Ikmal</span>
          <span></span>
          <a href={sectionHref('about')}>Back to about</a>
        </footer>
      </main>
    </>
  );
}

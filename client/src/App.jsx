import React from 'react';
import { Navigate, Routes, Route, useLocation } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import Projects from './pages/Projects.jsx';
import Blogs from './pages/Blogs.jsx';
import Resume from './pages/Resume.jsx';
import Contact from './pages/Contact.jsx';
import NotFound from './pages/NotFound.jsx';

function Portfolio() {
  return (
    <Layout>
      <Home />
      <Projects />
      <Blogs />
      <Resume />
      <Contact />
    </Layout>
  );
}

export default function App() {
  const { search, hash } = useLocation();
  return (
    <Routes>
      <Route index element={<Portfolio />} />
      {['projects', 'blogs', 'resume', 'contact'].map((section) => (
        <Route
          key={section}
          path={section}
          element={
            <Navigate
              to={{ pathname: '/', search, hash: hash || `#${section}` }}
              replace
            />
          }
        />
      ))}
      <Route
        path="*"
        element={
          <Layout>
            <NotFound />
          </Layout>
        }
      />
    </Routes>
  );
}

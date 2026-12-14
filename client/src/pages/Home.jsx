import React from 'react';

// Replace client/public/assets/resume.pdf to update the downloadable resume.
const resumePdf = '/assets/resume.pdf';

export default function Home() {
  return (
    <section id="about" className="hero" tabIndex={-1}>
      <div className="hero-inner">
        <img className="avatar" src="/assets/pics.png" alt="Portrait of Afiq Ikmal" />
        <div>
          <div className="hero-socials">
            <a
              href="https://github.com/bangngah"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile (opens in a new tab)"
            >
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M8 0C3.58 0 0 3.58 0 8a8 8 0 0 0 5.47 7.59c.4.07.55-.17.55-.38v-1.49c-2.23.48-2.7-.95-2.7-.95-.36-.92-.89-1.16-.89-1.16-.73-.5.06-.49.06-.49.8.06 1.22.82 1.22.82.71 1.22 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.65 7.65 0 0 1 4 0c1.53-1.03 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.28.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.74.54 1.49v2.19c0 .21.15.46.55.38A8 8 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/in/afiq-ikmal-419838225/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile (opens in a new tab)"
            >
              <span className="linkedin-icon" aria-hidden="true">
                in
              </span>
            </a>
          </div>
          <h1>
            Afiq Ikmal<span className="coral">.</span>
          </h1>
          <p className="role">
            Computer Science graduate <span></span> 
          </p>
          <div className="hero-actions">
            <a className="resume-link" href={resumePdf} download="Afiq-Ikmal-Resume.pdf">
              Download resume
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

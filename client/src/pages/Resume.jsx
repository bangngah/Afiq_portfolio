import React from 'react';

export default function Resume() {
  return (
    <section id="resume" className="portfolio-section" tabIndex={-1}>
      <p className="eyebrow">AFIQ IKMAL / PORTFOLIO</p>
      <h2>
        Resume<span className="coral">.</span>
      </h2>
      <section className="resume-section">
        <h3>Work &amp; Experience</h3>
        <article>
          <h4>Graduate Trainee, PMC System Validation</h4>
          <p>Intel Microelectronics, Bayan Lepas</p>
          <ul>
            <li>
              Performed pre-silicon emulation and post-silicon validation of power states,
              reset sequences, and firmware functionality.
            </li>
            <li>
              Ran sanity and regression tests for sleep and wake transitions, USB-C,
              Thunderbolt, and peripheral hot-plug.
            </li>
            <li>
              Prepared, patched, and flashed BIOS and IFWI images, then verified firmware
              versions and platform configurations.
            </li>
            <li>
              Investigated failures using firmware traces, register dumps, waveform
              analysis, PythonSV, and other debugging tools.
            </li>
            <li>
              Configured Windows and Linux test environments and maintained emulation and
              hardware test scripts.
            </li>
          </ul>
        </article>
        <article>
          <h4>Backend Developer</h4>
          <p>Youknowtech</p>
          <ul>
            <li>
              Helped develop a full-stack application for wedding events, guest RSVPs, and
              event details.
            </li>
            <li>
              Helped design and integrate CRUD APIs with Node.js, Express, and Supabase
              (PostgreSQL), and built modular endpoints for creating, updating, and
              deleting projects.
            </li>
            <li>
              Implemented features for managing couple and contact details, event dates,
              and directions with Google Maps and Waze.
            </li>
            <li>
              Integrated Swagger UI for API documentation and testing, with a focus on
              scalability, data validation, and real-time updates through Supabase.
            </li>
          </ul>
        </article>
        <article>
          <h4>Cloud Administrator Trainee</h4>
          <p>APU Certified Cloud Administrator</p>
          <ul>
            <li>Participated in APU’s Azure Cloud Administrator bootcamp.</li>
          </ul>
        </article>
        <article>
          <h4>Full-Stack Developer Intern</h4>
          <p>SADA (Syarikat Air Darulaman)</p>
          <ul>
            <li>
              Developed an Inventory Management System for the ICT department to track
              borrowed items using PHP, MySQL, HTML, CSS, and JavaScript.
            </li>
            <li>
              Helped maintain the company website and learned the fundamentals of Laravel.
            </li>
          </ul>
        </article>
      </section>
      <section className="resume-section">
        <h3>Educational Background</h3>
        <article>
          <h4>Bachelor of Computer Science with Honours</h4>
          <p>Universiti Putra Malaysia (UPM) · CGPA 3.626</p>
        </article>
        <article>
          <h4>Foundation of Agriculture Science</h4>
          <p>Universiti Putra Malaysia (UPM)</p>
        </article>
        <article>
          <h4>Sekolah Menengah Kebangsaan Jitra</h4>
        </article>
      </section>
      <section className="resume-section">
        <h3>Qualifications &amp; Certifications</h3>
        <article>
          <h4>Bachelor of Computer Science with Honours</h4>
          <p>Second Class Upper</p>
        </article>
        <article>
          <h4>APU Certified Cloud Administrator</h4>
          <ul>
            <li>
              Microsoft Certified: Azure Administrator Associate (Credential ID
              480ADE206A08472A)
            </li>
            <li>
              Microsoft Certified: Azure Fundamentals (Credential ID 3030F30F1F738AB9)
            </li>
          </ul>
        </article>
      </section>
    </section>
  );
}

import React, { useState } from "react";
import "./Experience.css";
import { internships } from "../data/experienceData";

function Experience() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleDescription = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="experience" className="experience-section">
      <div className="experience-container">

        {/* =========================
            EXPERIENCE HEADING
        ========================== */}
        <div className="experience-heading">

          <div className="section-label">
            MY EXPERIENCE
          </div>

          <h2>Internships</h2>

          <p className="experience-subtitle">
            My practical learning and professional experience
          </p>

        </div>


        {/* =========================
            INTERNSHIP CARDS
        ========================== */}
        <div className="experience-grid">

          {internships.map((internship, index) => (

            <div
              className={`experience-card ${
                openIndex === index ? "active" : ""
              }`}
              key={index}
            >

              {/* CARD TOP */}
              <div className="experience-card-top">

                <span className="experience-badge">
                  INTERNSHIP
                </span>

                <h3>{internship.title}</h3>

                <h4>{internship.company}</h4>

                <p className="experience-duration">
                  {internship.duration}
                </p>

              </div>


              {/* ACTION BUTTONS */}
              <div className="experience-actions">

                {/* VIEW CERTIFICATE */}
                <a
                  href={internship.certificate}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="certificate-view-btn"
                >
                  👁 View Certificate
                </a>


                {/* DOWNLOAD CERTIFICATE */}
                <a
                  href={internship.certificate}
                  download
                  className="certificate-download-btn"
                >
                  ↓ Download
                </a>


                {/* DROPDOWN */}
                <button
                  className={`dropdown-btn ${
                    openIndex === index ? "rotate" : ""
                  }`}
                  onClick={() => toggleDescription(index)}
                  aria-label="Show internship description"
                >
                  ▼
                </button>

              </div>


              {/* DESCRIPTION */}
              {openIndex === index && (

                <div className="experience-description">

                  <div className="description-divider"></div>

                  <h5>About the Internship</h5>

                  <p>
                    {internship.description}
                  </p>

                  <h5>Skills & Areas</h5>

                  <p className="experience-skills-text">
                    {internship.skills}
                  </p>

                </div>

              )}

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default Experience;
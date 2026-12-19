
import "./Certifications.css";
import { certificates } from "../data/certificatesData";

function Certifications() {
  return (
    <section id="certifications" className="certifications-section">

      <div className="certifications-heading">
        <span className="certifications-subtitle">
          MY ACHIEVEMENTS
        </span>

        <h2>Certifications & Achievements</h2>

        <p>
          My learning journey, certifications and accomplishments
        </p>
      </div>

      <div className="certifications-container">
        {certificates.map((certificate, index) => (
          <div className="certification-card" key={index}>

            <span className="certification-badge">
              CERTIFICATION
            </span>

            <div className="certification-icon">
              📜
            </div>

            <h3>{certificate.title}</h3>

            <p className="certification-type">
              {certificate.type}
            </p>

            <div className="certificate-buttons">
              <a
                href={certificate.file}
                target="_blank"
                rel="noopener noreferrer"
                className="certificate-view-btn"
              >
                👁 View Certificate
              </a>

              <a
                href={certificate.file}
                download
                className="certificate-download-btn"
              >
                ↓ Download
              </a>
            </div>

          </div>
        ))}
      </div>

    </section>
  );
}

export default Certifications;

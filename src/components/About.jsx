import React from "react";
import "./About.css";
import "./Education.css";
import { technicalSkills, softSkills } from "../data/aboutData";

function About() {

  return (
    <section id="about" className="about-section">
      <div className="about-container">

        {/* LEFT SIDE - ABOUT ME */}
        <div className="about-left">
          <h2>Who I Am</h2>

          <div className="about-card">
            <p>
              I am an enthusiastic and dedicated Computer Science Engineering
              student with a strong interest in software development, web
              technologies, and cybersecurity.
            </p>

            <p>
              I have a foundation in C, Java, Python, HTML, CSS, JavaScript,
              and MySQL. I am a quick learner with good problem-solving,
              analytical, communication, teamwork, and time-management skills.
            </p>

            <p>
              I am interested in applying my academic knowledge to real-world
              projects, learning new technologies, and growing professionally
              while contributing to an organization.
            </p>
          </div>

          <div className="strengths">
            <span className="small-title">MY STRENGTHS</span>
            <h3>Technical Skills</h3>

            <div className="skill-list">
              {technicalSkills.map((skill, index) => (
                <div
                  key={index}
                  className="skill-item"
                  data-percentage={skill.percentage}
                  style={{ "--skill-percent": `${skill.percentage}%` }}
                >
                  <span className="skill-name">{skill.name}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="soft-skills">
            <h3>Soft Skills</h3>
            <div className="soft-skill-grid">
              {softSkills.map((skill, index) => (
                <div
                  key={index}
                  className="soft-skill-item"
                  data-percentage={skill.percentage}
                >
                  <div className="skill-name">{skill.name}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT SIDE - EDUCATION */}
        <div className="education-section">
          <h2>Education</h2>

          <div className="education-timeline">

            {/* B.TECH */}
            <div className="education-card">
              <div className="education-icon">🎓</div>

              <div className="education-content">
                <span className="education-year">2023 – 2027</span>

                <h3>B.Tech – Computer Science Engineering</h3>

                <p className="institution">
                  NBKR Institute of Science and Technology
                </p>

                <div className="education-result">
                  <strong>7.90 CGPA</strong>
                  <span>Currently Pursuing</span>
                </div>
              </div>
            </div>

            {/* INTERMEDIATE */}
            <div className="education-card">
              <div className="education-icon">📚</div>

              <div className="education-content">
                <span className="education-year">2021 – 2023</span>

                <h3>Intermediate / 12th</h3>

                <p className="institution">
                  Narayana Junior College, Gudur
                </p>

                <div className="education-result">
                  <strong>82.4%</strong>
                  <span>Completed</span>
                </div>
              </div>
            </div>

            {/* 10TH */}
            <div className="education-card">
              <div className="education-icon">🏫</div>

              <div className="education-content">
                <span className="education-year">2021</span>

                <h3>High School / 10th</h3>

                <p className="institution">
                  Little Angels Public School
                </p>

                <div className="education-result">
                  <strong>91.2%</strong>
                  <span>Completed</span>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

export default About;
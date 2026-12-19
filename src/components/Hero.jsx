
import { useEffect, useState } from "react";
import "./Hero.css";

function Hero() {
  const roles = [
    "Python Developer",
    "Frontend Developer",
    "Tech Enthusiast",
    "Computer Science Student"
  ];

  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2500);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="hero-section" id="home">

      <div className="hero-content">

        {/* LEFT SIDE - INTRODUCTION */}

        <div className="hero-text">

          <span className="hero-greeting">
            HELLO, WELCOME TO MY PORTFOLIO
          </span>

          <h1>
            I'm
            <span>Nanu Sumanjali</span>
          </h1>

          <div className="hero-role">
            <span key={roleIndex} className="role-animation">
              {roles[roleIndex]}
            </span>

            <span className="role-cursor">|</span>
          </div>

          <p className="hero-description">
            A passionate Computer Science Engineering student
            interested in technology, software development and
            creating meaningful digital experiences.
          </p>

          <div className="hero-buttons">

            <a
              href="/resume.pdf"
              download
              className="hero-cta"
            >
              Download Resume <span>↓</span>
            </a>

            <a
              href="#contact"
              className="hero-contact"
            >
              Contact Me <span>↗</span>
            </a>

          </div>

          <div className="hero-social-text">
            <span>Python</span>
            <span>Web Development</span>
            <span>AI / ML</span>
          </div>

        </div>

        {/* RIGHT SIDE - PROFILE IMAGE */}

        <div className="hero-image-container">

          <img
            src="/profile.png"
            alt="Nanu Sumanjali"
            className="hero-image"
          />

          <div className="available-badge">

            <span className="available-dot"></span>

            <div className="available-text">
              <strong>AVAILABLE</strong>
              <small>for work</small>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;

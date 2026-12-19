
import { useState, useEffect } from "react";
import ThemeToggle from "./ThemeToggle";
import "./Navbar.css";

function Navbar({ theme, toggleTheme }) {
  const [activeSection, setActiveSection] = useState("home");

  const navItems = [
    { name: "Home", id: "home" },
    { name: "About", id: "about" },
    { name: "Experience", id: "experience" },
    { name: "Projects", id: "projects" },
    { name: "Certifications", id: "certifications" },
    { name: "Contact", id: "contact" }
  ];

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        root: null,
        rootMargin: "-30% 0px -60% 0px",
        threshold: 0
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <nav className="navbar">

      {/* LOGO */}
      <div className="nav-logo">
        <div className="ns-circle">NS</div>

        <div className="nav-name">
          <span>NANU</span>
          <strong>SUMANJALI</strong>
        </div>
      </div>

      {/* NAVIGATION LINKS */}
      <div className="nav-links">
        {navItems.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={activeSection === item.id ? "active" : ""}
            aria-current={
              activeSection === item.id ? "location" : undefined
            }
            onClick={() => setActiveSection(item.id)}
          >
            {item.name}
          </a>
        ))}

        <ThemeToggle
          theme={theme}
          toggleTheme={toggleTheme}
        />
      </div>

    </nav>
  );
}

export default Navbar;

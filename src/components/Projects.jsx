
import "./Projects.css";
import { projects } from "../data/projectsData";

function Projects() {
  return (
    <section id="projects" className="projects-section">
      <h2>Featured Projects</h2>

      <div className="projects-container">
        {projects.map((project) => (
          <div key={project.id} className="project-card">

            <div className="project-image">
              <span>{project.emoji}</span>
            </div>

            <div className="project-content">
              <h3>{project.title}</h3>

              <p className="project-description">
                {project.description}
              </p>

              <div className="project-tech">
                {project.technologies.map((tech, index) => (
                  <span key={index} className="tech-tag">
                    {tech}
                  </span>
                ))}
              </div>

            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;

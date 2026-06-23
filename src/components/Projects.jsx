import "./Projects.css";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    title: "🎵 BandVerse",
    description:
      "A platform that helps musicians showcase their talent, connect with fellow artists, discover jam partners, find performance opportunities, and build a sustainable career in music.",
    tech: ["React", "JavaScript", "CSS", "Supabase"],
    github: "#", // Add your GitHub link
    demo: "#", // Add your Live Demo link
  },
  {
    title: "🎮 GameHub Shop",
    description:
      "A modern e-commerce website for gaming accessories featuring a responsive UI, product listings, shopping cart functionality, and a seamless browsing experience.",
    tech: ["React", "Vite", "CSS", "JavaScript"],
    github: "#", // Add your GitHub link
    demo: "#", // Add your Live Demo link
  },
];

const Projects = () => {
  return (
    <section className="projects" id="projects">
      <div className="projects-header">
        <p>MY WORK</p>
        <h2>Featured Projects</h2>
        <span>
          A selection of projects that reflect my passion for development,
          design, and solving real-world problems.
        </span>
      </div>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <div className="project-number">
              {String(index + 1).padStart(2, "0")}
            </div>

            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <div className="tech-stack">
              {project.tech.map((tech, i) => (
                <span key={i}>{tech}</span>
              ))}
            </div>

            <div className="project-links">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaGithub /> GitHub
              </a>

              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaExternalLinkAlt /> Live Demo
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
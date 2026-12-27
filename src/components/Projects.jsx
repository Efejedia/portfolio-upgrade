
import { useEffect, useState } from "react";
import { tilt } from "../hooks";
import { Reveal, SectionHeader } from "./ui";

const API_URL = "https://portfolio-backend-zf2e.onrender.com";

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await fetch(`${API_URL}/api/projects`);

        if (!response.ok) {
          throw new Error("Failed to fetch projects");
        }

        const data = await response.json();

        // Supports either an array or { projects: [...] }
        setProjects(Array.isArray(data) ? data : data.projects || []);
      } catch (err) {
        console.error("Projects fetch error:", err);
        setError("Unable to load projects. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  return (
    <section id="projects" className="projects">
      <div className="container">
        <SectionHeader n="03" title="Featured Projects" />

        <div id="projects-container">
          {loading && <p>Loading projects...</p>}

          {error && <p className="no-projects">{error}</p>}

          {!loading && !error && projects.length === 0 && (
            <p className="no-projects">No projects yet.</p>
          )}

          {!loading && !error && projects.map((p) => (
            <Reveal
              as="article"
              className="project-card"
              key={p._id || p.title}
              {...tilt}
            >
              <div className="project-image">
                {p.image ? (
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                  />
                ) : (
                  <div className="image-placeholder">
                    <i className="fas fa-code"></i>
                  </div>
                )}

                <div className="project-overlay">
                  <div className="project-links">
                    {p.githubUrl && (
                      <a
                        className="project-link"
                        href={p.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label="Source code"
                      >
                        <i className="fab fa-github"></i>
                      </a>
                    )}

                    {p.liveUrl && (
                      <a
                        className="project-link"
                        href={p.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label="Live site"
                      >
                        <i className="fas fa-external-link-alt"></i>
                      </a>
                    )}
                  </div>
                </div>
              </div>

              <div className="project-content">
                <h3>{p.title}</h3>
                <p>{p.description}</p>

                <div className="project-tech">
                  {(p.technologies || []).map((tech) => (
                    <span className="tech-tag" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

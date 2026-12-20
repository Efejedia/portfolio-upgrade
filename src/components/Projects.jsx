import { projects } from "../data";
import { tilt } from "../hooks";
import { Reveal, SectionHeader } from "./ui";

export default function Projects() {
  return (
    <section id="projects" className="projects">
      <div className="container">
        <SectionHeader n="03" title="Featured Projects" />
        <div id="projects-container">
          {projects.length === 0 && <p className="no-projects">No projects yet.</p>}
          {projects.map((p) => (
            <Reveal as="article" className="project-card" key={p.title} {...tilt}>
              <div className="project-image">
                {p.image ? <img src={p.image} alt={p.title} loading="lazy" /> : <div className="image-placeholder"><i className="fas fa-code"></i></div>}
                <div className="project-overlay">
                  <div className="project-links">
                    {p.github && <a className="project-link" href={p.github} target="_blank" rel="noreferrer" aria-label="Source code"><i className="fab fa-github"></i></a>}
                    {p.live && <a className="project-link" href={p.live} target="_blank" rel="noreferrer" aria-label="Live site"><i className="fas fa-external-link-alt"></i></a>}
                  </div>
                </div>
              </div>
              <div className="project-content">
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <div className="project-tech">{p.tech.map((t) => <span className="tech-tag" key={t}>{t}</span>)}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

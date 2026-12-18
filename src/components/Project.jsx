import { projects } from "../assets/details";
import { FiArrowUpRight } from "react-icons/fi";
import { FaGithub } from "react-icons/fa";

export default function Project() {
  return <section className="wrap chapter" id="projects">
    <div className="project-heading"><h2>Selected <em>projects</em></h2></div>
    <div className="gallery">{projects.map(project =>
      <article key={project.title}>
        <a className="art" href={project.live === "#" ? project.github : project.live} target="_blank" rel="noreferrer">
          <img loading="lazy" src={project.image} alt={project.title} />
        </a>
        <h3>{project.title}</h3>
        <small>{project.tech.join(" · ")}</small>
        <p>{project.description}</p>
        <div className="links">
          {project.live !== "#" && <a href={project.live} target="_blank" rel="noreferrer">Live demo <FiArrowUpRight /></a>}
          {project.github && <a href={project.github} target="_blank" rel="noreferrer">Source code <FaGithub /></a>}
        </div>
      </article>)}</div>
  </section>;
}

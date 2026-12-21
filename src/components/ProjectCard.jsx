import Icon from "./Icon";
import SkillBadge from "./SkillBadge";

export default function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="project-cover">
        <img src={project.image} alt="" width="880" height="479" loading="lazy" decoding="async" />
        {project.status && (
          <span className="project-status" data-upcoming={project.status === "Coming soon"}>
            <span />{project.status}
          </span>
        )}
        {project.imageLabel && <span className="cover-label">{project.imageLabel}</span>}
      </div>
      <div className="project-body">
        <p className="project-type">{project.type}</p>
        <h3>{project.title}</h3>
        <p className="project-description">{project.description}</p>
        {project.contribution && <p className="project-contribution">{project.contribution}</p>}
        <ul className="badge-list" aria-label="Technologies and platform">
          {project.tech.map((item) => <SkillBadge key={item}>{item}</SkillBadge>)}
        </ul>
        {project.href && (
          <a
            className="project-link"
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.action} — ${project.title}`}
          >
            {project.action}<Icon name="external" />
          </a>
        )}
      </div>
    </article>
  );
}

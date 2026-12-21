import { useState } from "react";
import { projects } from "../data/projects";
import SectionHeading from "../components/SectionHeading";
import ProjectCard from "../components/ProjectCard";

const filters = [
  { id: "all", label: "All projects" },
  { id: "games", label: "Games" },
  { id: "frontend", label: "Frontend" },
];

export default function Projects() {
  const [filter, setFilter] = useState("all");
  const visibleProjects = filter === "all" ? projects : projects.filter((project) => project.category === filter);

  return (
    <section className="section work-section" id="projects" aria-labelledby="projects-title" tabIndex={-1}>
      <div className="container">
        <div className="work-header">
          <SectionHeading
            id="projects-title"
            label="Portfolio"
            title="Selected Work"
            description="Published games, prototypes, and frontend projects."
          />
          <div className="project-filters" role="group" aria-label="Filter projects">
            {filters.map(({ id, label }) => (
              <button type="button" key={id} onClick={() => setFilter(id)} aria-pressed={id === filter} aria-controls="project-results">
                {label}
              </button>
            ))}
          </div>
        </div>
        <p className="sr-only" role="status">{visibleProjects.length} {visibleProjects.length === 1 ? "project" : "projects"} shown</p>
        <div className="project-grid" id="project-results" data-filter={filter}>
          {visibleProjects.map((project) => <ProjectCard key={project.id} project={project} />)}
        </div>
      </div>
    </section>
  );
}

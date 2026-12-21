import Icon from "../components/Icon";
import SectionHeading from "../components/SectionHeading";
import SkillBadge from "../components/SkillBadge";
import { skillGroups } from "../data/skills";

export default function Skills() {
  return (
    <section className="section" id="skills" aria-labelledby="skills-title" tabIndex={-1}>
      <div className="container">
        <SectionHeading id="skills-title" title="Technical Skills" />
        <div className="skills-grid">
          {skillGroups.map(({ title, icon, skills }) => (
            <article className="skill-card" key={title}>
              <span className="skill-icon"><Icon name={icon} /></span>
              <h3>{title}</h3>
              <ul className="badge-list" aria-label={title}>
                {skills.map((skill) => <SkillBadge key={skill}>{skill}</SkillBadge>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

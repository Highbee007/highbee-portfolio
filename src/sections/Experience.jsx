import SectionHeading from "../components/SectionHeading";
import { experience } from "../data/experience";

export default function Experience() {
  return (
    <section className="section experience-section" id="experience" aria-labelledby="experience-title" tabIndex={-1}>
      <div className="container experience-layout">
        <SectionHeading id="experience-title" title="Experience" />
        <ol className="timeline">
          {experience.map(({ organization, role, period, details }) => (
            <li className="timeline-item" key={organization}>
              <p className="timeline-period">{period}</p>
              <h3>{organization}</h3>
              <p className="timeline-role">{role}</p>
              <ul className="role-details">
                {details.map((detail) => <li key={detail}>{detail}</li>)}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

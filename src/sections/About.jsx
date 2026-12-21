import Icon from "../components/Icon";
import SectionHeading from "../components/SectionHeading";

export default function About() {
  return (
    <section className="section about-section" id="about" aria-labelledby="about-title" tabIndex={-1}>
      <div className="container about-layout">
        <div className="about-intro">
          <SectionHeading id="about-title" label="About" title="From the web to games." />
          <p className="location"><Icon name="pin" /> Based in Nigeria</p>
        </div>
        <div className="about-copy">
          <p>
            I started in frontend development, building responsive interfaces with HTML, CSS, JavaScript and React. That work sparked my interest in how people interact with software and led me to gameplay programming.
          </p>
          <p>
            I trained in Unity at GameUp Africa, then joined Leti Arts as a game development intern. I’ve built solo games in Unity and Godot and worked with a multidisciplinary team on Digital Quest, an educational platformer.
          </p>
          <p>
            I’m interested in gameplay systems that teams can reuse, controls that feel responsive, and web interfaces that are easy to use.
          </p>
        </div>
      </div>
    </section>
  );
}

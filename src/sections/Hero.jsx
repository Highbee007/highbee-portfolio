import gamepad from "../assets/images/gamepad.jpg";
import Button from "../components/Button";

const tools = ["Unity", "C#", "Godot", "React", "JavaScript"];

export default function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title" tabIndex={-1}>
      <div className="container hero-layout">
        <div className="hero-copy">
          <p className="availability"><span /> Open to remote work</p>
          <h1 id="hero-title">Building Games.<br /><span>Creating Experiences.</span></h1>
          <p className="hero-description">
            I’m <strong>Ibrahim Nageri</strong>, a game developer and frontend developer based in Nigeria. I build gameplay systems and interactive web experiences.
          </p>
          <div className="hero-actions">
            <Button href="#projects" icon="down">Explore My Work</Button>
            <Button href="#contact" icon="external" variant="outline">Get In Touch</Button>
          </div>
          <ul className="hero-tools" aria-label="Core technologies">
            {tools.map((tool) => <li key={tool}>{tool}</li>)}
          </ul>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <img src={gamepad} alt="" width="1448" height="1086" fetchPriority="high" />
          <span className="visual-corner" /><span className="visual-corner" />
          <span className="visual-corner" /><span className="visual-corner" />
        </div>
      </div>
    </section>
  );
}

import Button from "../components/Button";
import Icon from "../components/Icon";
import { profile } from "../data/profile";

export default function Contact() {
  return (
    <section className="section contact-section" id="contact" aria-labelledby="contact-title" tabIndex={-1}>
      <div className="container">
        <div className="contact-panel">
          <div>
            <p className="eyebrow">Contact</p>
            <h2 id="contact-title">Let’s work together.</h2>
            <p>Based in Nigeria and open to remote opportunities in game development and frontend engineering.</p>
            <div className="hero-actions">
              {profile.email ? (
                <Button href={`mailto:${profile.email}`} icon="mail">Email Me</Button>
              ) : (
                <Button href={profile.linkedIn} target="_blank" rel="noopener noreferrer" icon="external">Connect on LinkedIn</Button>
              )}
              <Button href={`${import.meta.env.BASE_URL}Ibrahim-Nageri-CV.pdf`} variant="outline" icon="download" download>Download CV</Button>
            </div>
          </div>
          <ul className="contact-links" aria-label="Profiles">
            {profile.email && <li><a href={profile.linkedIn} target="_blank" rel="noopener noreferrer">LinkedIn <Icon name="external" /></a></li>}
            <li><a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub <Icon name="external" /></a></li>
            <li><a href={profile.itch} target="_blank" rel="noopener noreferrer">itch.io <Icon name="external" /></a></li>
          </ul>
        </div>
      </div>
    </section>
  );
}

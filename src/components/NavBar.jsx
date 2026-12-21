import { useRef, useState } from "react";
import Brand from "./Brand";
import Button from "./Button";
import Icon from "./Icon";

const links = [
  { label: "Work", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
];

export default function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggle = useRef(null);

  function closeMenu(event) {
    setMenuOpen(false);
    const destination = document.getElementById(event.currentTarget.hash.slice(1));
    destination?.focus({ preventScroll: true });
  }

  function handleKeyDown(event) {
    if (event.key === "Escape" && menuOpen) {
      setMenuOpen(false);
      toggle.current.focus();
    }
  }

  return (
    <header className="site-header">
      <nav className="container navbar" aria-label="Main" onKeyDown={handleKeyDown}>
        <Brand onClick={menuOpen ? closeMenu : undefined} />
        <button
          type="button"
          className="menu-toggle"
          ref={toggle}
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="navigation-links"
        >
          <Icon name={menuOpen ? "close" : "menu"} />
        </button>
        <div className="navigation" id="navigation-links" data-open={menuOpen}>
          <ul className="nav-links">
            {links.map(({ label, href }) => (
              <li key={href}><a href={href} onClick={menuOpen ? closeMenu : undefined}>{label}</a></li>
            ))}
          </ul>
          <Button href="#contact" variant="outline" icon="external" onClick={menuOpen ? closeMenu : undefined}>
            Let’s Talk
          </Button>
        </div>
      </nav>
    </header>
  );
}

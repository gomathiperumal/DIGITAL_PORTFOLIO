import { useEffect, useState } from "react";

const links = [
  ["home", "Home"],
  ["about", "About"],
  ["skills", "Skills"],
  ["experience", "Experience"],
  ["projects", "Projects"],
  ["education", "Education"],
];

export default function Navbar({ isScrolled, activeSection }) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("menu-open", isOpen);
    return () => document.body.classList.remove("menu-open");
  }, [isOpen]);

  useEffect(() => {
    const closeOnDesktop = () => {
      if (window.innerWidth > 760) setIsOpen(false);
    };
    window.addEventListener("resize", closeOnDesktop);
    return () => window.removeEventListener("resize", closeOnDesktop);
  }, []);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className={`site-header${isScrolled ? " is-scrolled" : ""}`} id="top">
      <nav className="navigation container" aria-label="Main navigation">
        <a className="brand" href="#home" aria-label="Gomati Perumal — home">
          Gomati Perumal<span>.</span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls="primary-menu"
          onClick={() => setIsOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
        <div
          className={`nav-menu${isOpen ? " is-open" : ""}`}
          id="primary-menu"
        >
          <div className="nav-links">
            {links.map(([id, label]) => (
              <a
                className={`nav-link${activeSection === id ? " is-active" : ""}`}
                href={`#${id}`}
                aria-current={activeSection === id ? "location" : undefined}
                key={id}
                onClick={closeMenu}
              >
                {label}
              </a>
            ))}
          </div>
          <a className="nav-contact" href="#contact" onClick={closeMenu}>
            Let&apos;s talk <span aria-hidden="true">↗</span>
          </a>
        </div>
      </nav>
    </header>
  );
}

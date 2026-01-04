import "./Navbar.css";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Navbar() {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (!el) return;

    const offset = 80; // navbar height
    const y = el.getBoundingClientRect().top + window.scrollY - offset;

    window.scrollTo({ top: y, behavior: "smooth" });
  };

  return (
    <header className="nav">
      <div className="nav__inner">
        <div className="nav__logo" onClick={() => scrollToSection("home")}>
          Portfolio
        </div>

        <nav className="nav__links">
          <button onClick={() => scrollToSection("home")}>Home</button>
          <button onClick={() => scrollToSection("about")}>About</button>
          <button onClick={() => scrollToSection("skills")}>Skills</button>
          <button onClick={() => scrollToSection("projects")}>Projects</button>
          <button onClick={() => scrollToSection("contact")}>Contact</button>
        </nav>

        <div className="nav__icons">
          <a
            href="https://github.com/Deekshitha0331"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            title="GitHub"
            className="icon-btn"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/deekshitha-aluka-733b06272/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            title="LinkedIn"
            className="icon-btn"
          >
            <FaLinkedin />
          </a>

          
        </div>
      </div>
    </header>
  );
}

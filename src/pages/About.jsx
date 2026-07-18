import "./About.css";
export default function About() {
  return (
    <section id="about" className="about">
      <div className="about__container">
        
        <div className="about__image">
          <img
            src="/about-illustration.jpg"
            alt="About illustration"
          />
        </div>
        
        <div className="about__content">
          <h2>About Me</h2>
          <p>
            I am <span className="highlight">Deekshitha Aluka</span>, a Computer
            Science graduate from Arizona State University (Summa Cum Laude,
            3.95 GPA) with a minor in Psychology. I have a strong interest in
            infrastructure engineering, production reliability, and backend
            systems. I care deeply about building systems that people can
            trust and depend on, and I'm driven to keep learning and growing
            through hands-on, real-world experience.
          </p>
          <h3>Education</h3>
          <p>
            <strong>Bachelor's:</strong> Arizona State University <br />
            <strong>Intermediate:</strong> Narayana Junior College <br />
            <strong>School:</strong> Johnson Grammar School
          </p>
          <h3>Positions Held</h3>
          <p>
  Member{" "}
  
    href="http://asuwics.org"
    target="_blank"
    rel="noopener noreferrer"
    className="highlight-link"
  >
    Women in Computer Science
  </a>
</p>
          <a href="#projects" className="about__button">
            Explore My Work
          </a>
        </div>
      </div>
    </section>
  );
}

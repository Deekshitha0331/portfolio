import "./Projects.css";

export default function Projects() {
  const projects = [
    {
      title: "Happenly — Event Planning Web Application",
      org: "Arizona State University",
      date: "Aug 2025 – Present",
      description:
        "Built an event planning web app using Python, Streamlit, Supabase, and PostgreSQL for secure data storage and real-time planning workflows.",
      tech: ["Python", "Streamlit", "Supabase", "PostgreSQL"],
      github: "https://github.com/Deekshitha0331/HappenlyEventPlanner.git", 
      image: "/project-happenly.jpg", 
    },
    {
      title: "Campus Dining Finder & Menu Explorer",
      org: "Arizona State University",
      date: "Aug 2025 – Present",
      description:
        "Developed an iOS app using Swift/SwiftUI with persistence and real-time menu updates via RESTful APIs, following MVVM architecture.",
      tech: ["Swift", "SwiftUI", "Firebase/SwiftData", "REST API", "MVVM"],
      github: "https://github.com/Deekshitha0331/CampusDiningFinder.git", 
      image: "/project-dining.jpg", 
    },
    {
      title: "Secure Help System",
      org: "Arizona State University",
      date: "Aug 2024 – Dec 2024",
      description:
        "Developed a secure, role-based help management system in Java with OTP authentication, password recovery, and robust JUnit test suites.",
      tech: ["Java", "OTP Auth", "Access Control", "JUnit"],
      github: "https://github.com/Deekshitha0331/SecureHelpSystem.git", 
      image: "/project-help-system.jpg", 
    },
  ];

  return (
    <section id="projects" className="projects">
      <div className="projects__inner">
        <h2 className="projects__title">Projects</h2>

        <div className="projects__list">
          {projects.map((p) => (
            <article key={p.title} className="projectCard">
              
              <div className="projectCard__imageWrap">
                <img className="projectCard__image" src={p.image} alt={p.title} />
              </div>

             
              <div className="projectCard__content">
                <h3 className="projectCard__title">{p.title}</h3>

                <div className="projectCard__meta">
                  <span className="projectCard__org">{p.org}</span>
                  <span className="projectCard__dot">•</span>
                  <span className="projectCard__date">{p.date}</span>
                </div>

                <p className="projectCard__desc">{p.description}</p>

                <div className="projectCard__tech">
                  {p.tech.map((t) => (
                    <span key={t} className="techPill">
                      {t}
                    </span>
                  ))}
                </div>

                <a
                  className="projectCard__button"
                  href={p.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  View Project
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

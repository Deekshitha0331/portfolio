import "./Skills.css";
import {
  FaHtml5,
  FaCss3Alt,
  FaJava,
  FaPython,
  FaReact,
  FaDatabase,
} from "react-icons/fa";
import { SiC, SiCplusplus } from "react-icons/si";

export default function Skills() {
  const skills = [
    { name: "HTML", icon: <FaHtml5 />, className: "skill--html" },
    { name: "CSS", icon: <FaCss3Alt />, className: "skill--css" },
    { name: "Java", icon: <FaJava />, className: "skill--java" },
    { name: "C", icon: <SiC />, className: "skill--c" },
    { name: "C++", icon: <SiCplusplus />, className: "skill--cpp" },
    { name: "Python", icon: <FaPython />, className: "skill--python" },
    { name: "React.js", icon: <FaReact />, className: "skill--react" },
    { name: "SQL", icon: <FaDatabase />, className: "skill--sql" },
  ];

  const internships = [
    {
      role: "Software Developer Intern (Capstone)",
      company: "PNI Therapeutics",
      dates: "Aug 2025 – Present",
      highlight:
        "Building an iOS/Android app using React Native, Swift, Node.js, SQL, and AWS with real-time audio/video features.",
    },
    {
      role: "Software Developer Intern",
      company: "AKRA Investment Services Inc.",
      dates: "Jun 2025 – Aug 2025",
      highlight:
        "Worked on full-stack web applications by integrating backend data pipelines, REST APIs, and reporting services, modernizing legacy systems, and improving ETL and CI/CD workflows in an Agile SDLC environment.",
    },
  ];

  return (
    <section id="skills" className="skills">
      <div className="skills__inner">
        <h2 className="skills__title">Technologies</h2>

        <div className="skills__grid">
          {skills.map((s) => (
            <div key={s.name} className="skillCard">
              <div
                className={`skillIcon ${s.className}`}
                aria-label={s.name}
                title={s.name}
              >
                {s.icon}
              </div>
              <div className="skillLabel">{s.name}</div>
            </div>
          ))}
        </div>

        <h2 className="skills__title skills__title--spaced">Internship Experience</h2>

        <div className="internships">
          {internships.map((i) => (
            <div key={i.company + i.dates} className="internCard">
              <div className="internCard__top">
                <div className="internCard__left">
                  <div className="internCard__role">{i.role}</div>
                  <div className="internCard__company">{i.company}</div>
                </div>
                <div className="internCard__dates">{i.dates}</div>
              </div>

              <div className="internCard__desc">{i.highlight}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

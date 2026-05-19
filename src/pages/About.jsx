import "../styles/pages.css";
const EDUCATION = [
  {
    year: "2024 – 2028",
    role: "UVA Computer Engineering",
    place: "University Of Virginia— GPA 3.8",
  },
];

const EXPERIENCE = [
  {
    year: "Summer 2025",
    role: "Software Engineering Intern",
    place: "Lean Biologix",
  },
];

const SKILLS = {
  Languages: ["JavaScript", "TypeScript", "Python", "SQL", "HTML", "CSS"],
};

export default function About() {
  return (
    <main className="page page-enter">
      <div className="container">
        <div className="page-header">
          <p className="page-header__label">Who I am</p>
          <h1 className="page-header__title">About Me</h1>
        </div>

        <div className="about-layout">
          <div>
            <section className="about-section">
              <h2 className="about-section__title">Background</h2>
              <p>
                I'm Ryan Taylor a Computer engineer and I love chicken nuggets!
              </p>
            </section>

            <section className="about-section">
              <h2 className="about-section__title">Education</h2>
              <div className="timeline">
                {EDUCATION.map((item) => (
                  <div key={item.role} className="timeline-item">
                    <p className="timeline-item__year">{item.year}</p>
                    <p className="timeline-item__role">{item.role}</p>
                    <p className="timeline-item__place">{item.place}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Experience */}
            <section className="about-section">
              <h2 className="about-section__title">Experience</h2>
              <div className="timeline">
                {EXPERIENCE.map((item) => (
                  <div key={item.role} className="timeline-item">
                    <p className="timeline-item__year">{item.year}</p>
                    <p className="timeline-item__role">{item.role}</p>
                    <p className="timeline-item__place">{item.place}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <aside className="skills-sidebar">
            {Object.entries(SKILLS).map(([category, items]) => (
              <div key={category} className="skills-block">
                <p className="skills-block__title">{category}</p>
                <div className="skills-list">
                  {items.map((skill) => (
                    <span key={skill} className="tag">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </aside>
        </div>
      </div>
    </main>
  );
}

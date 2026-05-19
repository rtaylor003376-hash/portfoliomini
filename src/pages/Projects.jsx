import "../styles/pages.css";

// ── Edit this array to add / modify your projects ──────────────
const PROJECTS = [
  {
    id: "01",
    title: "Project 1",
    description: "Blah Blah Project stuff",
    link: "#",
  },
  {
    id: "02",
    title: "Project 2",
    description: "Blah Blah more Project Stuff",
    link: "#",
  },
];
export default function Projects() {
  return (
    <main className="page page-enter">
      <div className="container">
        <div className="page-header">
          <p className="page-header__label">What I've built</p>
          <h1 className="page-header__title">Projects</h1>
        </div>
        <div className="projects-grid">
          {PROJECTS.map((project, i) => (
            <article
              className="project-card"
              key={project.id}
              style={{ animationDelay: `${i * 0.07}s` }}
            >
              <p className="project-card__number">{project.id}</p>
              <h2 className="project-card__title">{project.title}</h2>
              <p className="project-card__desc">{project.description}</p>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}

import { Link } from "react-router-dom";
import "../styles/pages.css";

export default function Home() {
  return (
    <main className="home page-enter">
      <div className="home__inner">
        <div className="home__content">
          <h1 className="home__heading">Ryan Taylor</h1>

          <p className="home__bio">This is my forge mini</p>

          <div className="home__cta">
            <Link to="/projects" className="btn btn--primary">
              View Projects
            </Link>
            <Link to="/contact" className="btn btn--outline">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

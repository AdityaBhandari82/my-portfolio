import { Link } from "react-router-dom";
import { data } from "../data/data";

const Home = () => {
  return (
    <div className="home">

      <section className="hero">
        <h1>
          Hi, I'm <span>Aditya Bhandari</span>
        </h1>

        <p>
          I build scalable and modern web apps using React & TypeScript.
        </p>

        <div className="hero-buttons">
          <Link to="/projects" className="btn">Projects</Link>
          <Link to="/contact" className="btn-outline">Contact</Link>
        </div>
      </section>

      <div className="container">

        <section className="home-section">
          <h2>About</h2>
          <p>{data.about.desc}</p>
          <Link to="/about" className="link">Read More →</Link>
        </section>

        <section className="home-section">
          <h2>Skills</h2>

          <div className="grid">
            {data.skills.slice(0, 6).map((s, i) => (
              <div key={i} className="card">{s}</div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
};

export default Home;
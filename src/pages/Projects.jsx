import { data } from "../data/data";

const Projects = () => {
  return (
    <div className="page">
      <div className="container">

        <h1>Projects</h1>

        <div className="grid">
          {data.projects.map((p, i) => (
            <div key={i} className="card">
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
              <a href={p.link} target="_blank">View →</a>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Projects;
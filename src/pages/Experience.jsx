import { data } from "../data/data";

const Experience = () => {
  return (
    <div className="page">
      <div className="container">

        <h1>Experience</h1>

        <div className="grid">
          {data.experience.map((e, i) => (
            <div key={i} className="card">
              <h3>{e.company}</h3>
              <p>{e.role}</p>
              <span>{e.details}</span>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Experience;
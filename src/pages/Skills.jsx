import { data } from "../data/data";

const Skills = () => {
  return (
    <div className="page">
      <div className="container">

        <h1>Skills</h1>

        <div className="grid">
          {data.skills.map((s, i) => (
            <div key={i} className="card">{s}</div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Skills;
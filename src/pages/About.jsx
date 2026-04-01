import { data } from "../data/data";

const About = () => {
  return (
    <div className="page">
      <div className="container">

        <h1>About Me</h1>

        <p>{data.about.desc}</p>

        <h2>Achievements</h2>

        <div className="grid">
          {data.about.achievements.map((a, i) => (
            <div key={i} className="card">{a}</div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default About;
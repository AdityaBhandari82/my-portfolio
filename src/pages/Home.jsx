import { Link } from "react-router-dom";
import { data } from "../data/data";
import profile from "../assets/bhandrin img.jpeg"

const Home = () => {
  return (
    <div className="home">

      <section className="hero-container">

        {/* LEFT SIDE */}
        <div className="hero-text">
          <h1>
            Hi, I'm <span>Aditya Bhandari</span>
          </h1>

          <p>
Frontend Developer specializing in building scalable, high-performance, and user-centric web applications using React.js and TypeScript. I focus on creating clean, modern, and responsive interfaces while ensuring seamless user experiences across devices. 

Currently working on real-world production projects, I have hands-on experience in API integration, reusable component architecture, and optimizing application performance. I enjoy transforming complex problems into simple, intuitive, and visually appealing digital solutions.

Passionate about continuous learning, I strive to stay updated with modern frontend technologies and best practices, aiming to deliver impactful and efficient web experiences that add real value to users.          </p>

          <div className="hero-buttons">
            <Link to="/projects" className="btn">Projects</Link>
            <Link to="/contact" className="btn-outline">Contact</Link>
          </div>
        </div>

        {/* RIGHT SIDE IMAGE */}
        <div className="hero-img">
          <img src={profile} alt="profile" />
        </div>

      </section>

    </div>
  );
};

export default Home;
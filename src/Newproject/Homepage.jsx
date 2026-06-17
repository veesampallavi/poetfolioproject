import React from "react";
import "./Homepage.css";
import profile1 from '../images/profile1.jpeg';
function Homepage() {
  return (
    <>
      <header className="navbar">
        <div className="logo">Portfolio</div>

        <nav>
          <ul className="nav-links">
            <li><a href="/home">Home</a></li>
            <li><a href="/about">About</a></li>
            <li><a href="/skills">Skills</a></li>
            <li><a href="/projects">Projects</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-content">
          <h1>
            Hello, I'm <span>pallavi
          </span>
          </h1>

          <h2>Java Full Stack learner</h2>

          <p>
            Passionate learner with experience in Java, Spring Boot,
            React.
          </p>

          <div className="buttons">
            <button className="btn">Hire Me</button>
            <button className="btn">Download CV</button>
          </div>
        </div>

        <div className="hero-image">
          <img
            src={profile1}
            alt="Profile1"
          />
        </div>
      </section>
    </>
  );
}

export default Homepage;
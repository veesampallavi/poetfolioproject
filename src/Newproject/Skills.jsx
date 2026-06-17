import React from 'react'
import './Skills.css';
function Skills() {
  const skills = [
    "Java",
    "Spring Boot",
    "React JS",
    "JavaScript",
    "HTML",
    "CSS",
    "SQL",
  ];

  return (
    <section id="skills" className="skills-section">
      <div className="skills-container">
        <h1>Skills</h1>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div className="skill-card" key={index}>
              {skill}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
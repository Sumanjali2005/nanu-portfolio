import "./Skills.css";

const technicalSkills = [
  { name: "C", percentage: 75 },
  { name: "Java", percentage: 80 },
  { name: "Python", percentage: 85 },
  { name: "HTML", percentage: 90 },
  { name: "CSS", percentage: 88 },
  { name: "JavaScript", percentage: 85 },
  { name: "MySQL", percentage: 80 },
  { name: "Cybersecurity", percentage: 70 },
];

const softSkills = [
  { name: "Communication", percentage: 80 },
  { name: "Teamwork", percentage: 88 },
  { name: "Time Management", percentage: 82 },
];

function Skills() {
  return (
    <div className="strengths">
      <span className="small-title">MY STRENGTHS</span>
      <h3>Technical Skills</h3>

      <div className="skill-list">
        {technicalSkills.map((skill, index) => (
          <div
            key={index}
            className="skill-item"
            data-percentage={skill.percentage}
            style={{ "--skill-percent": `${skill.percentage}%` }}
          >
            <span className="skill-name">{skill.name}</span>
          </div>
        ))}
      </div>

      <div className="soft-skills">
        <h3>Soft Skills</h3>
        <div className="soft-skill-grid">
          {softSkills.map((skill, index) => (
            <div
              key={index}
              className="soft-skill-item"
              data-percentage={skill.percentage}
            >
              <div className="skill-name">{skill.name}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Skills;

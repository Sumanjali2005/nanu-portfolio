import "./Education.css";

function Education() {
  return (
    <>
      <h2>Education</h2>

      <div className="education-timeline">
        <div className="education-card">
          <div className="education-icon">🎓</div>

          <div className="education-content">
            <span className="education-year">2023 – 2027</span>
            <h3>B.Tech – Computer Science Engineering</h3>
            <p className="institution">NBKR Institute of Science and Technology</p>
            <div className="education-result">
              <strong>7.90 CGPA</strong>
              <span>Currently Pursuing</span>
            </div>
          </div>
        </div>

        <div className="education-card">
          <div className="education-icon">📚</div>

          <div className="education-content">
            <span className="education-year">2021 – 2023</span>
            <h3>Intermediate / 12th</h3>
            <p className="institution">Narayana Junior College, Gudur</p>
            <div className="education-result">
              <strong>82.4%</strong>
              <span>Completed</span>
            </div>
          </div>
        </div>

        <div className="education-card">
          <div className="education-icon">🏫</div>

          <div className="education-content">
            <span className="education-year">2021</span>
            <h3>High School / 10th</h3>
            <p className="institution">Little Angels Public School</p>
            <div className="education-result">
              <strong>91.2%</strong>
              <span>Completed</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Education;

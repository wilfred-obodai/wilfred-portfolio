import useScrollAnimation from "../hooks/useScrollAnimation";

function Skills() {
  useScrollAnimation();
  return (
    <section className="skills-section" id="skills">
      <h2 className="section-title  fade-up">Skills & Toolkit</h2>
      <hr className="section-line  fade-up" />

      {/* Skills Image */}
     <div className="skills-image-center">
      
  <div className="about-image">
    <img src="/skills.jpg" alt="Skills illustration" />
  </div>
</div>

      <div className="skills-container">
        {/* Virtual Assistant Skills */}
        <div className="skills-card">
          <h3>Virtual Assistant Skills</h3>
          <ul>
            <li>
              <strong>Productivity & Organization:</strong> Google Workspace
              (Docs, Sheets, Drive), Trello, Asana
            </li>
            <li>
              <strong>Communication:</strong> Slack, Zoom, professional email
              handling
            </li>
            <li>
              <strong>Key Strengths:</strong> Time management, problem-solving,
              information organization
            </li>
          </ul>
        </div>

        {/* Developer Skills */}
        <div className="skills-card">
          <h3>Developer Skills</h3>
          <ul>
            <li>
              <strong>Languages:</strong> HTML, CSS, JavaScript, Python
            </li>
            <li>
              <strong>Concepts:</strong> Object-Oriented Programming (OOP), Data
              Structures, Git & GitHub
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Skills;

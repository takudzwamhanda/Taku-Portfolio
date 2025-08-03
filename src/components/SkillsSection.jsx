import React from 'react';

function SkillsSection() {
  return (
    <section id="skills" className="skills">
      <h2>Skills & Expertise</h2>
      <div className="skills-grid">
        <div className="skill-category">
          <h3>Technical Skills</h3>
          <div className="skill-items">
            <div className="skill-item">
              <i className="fab fa-html5"></i>
              <span>HTML5 & Semantic Markup</span>
              <div className="skill-level">
                <div className="skill-progress" style={{ width: '100%' }}></div>
              </div>
            </div>
            <div className="skill-item">
              <i className="fab fa-css3-alt"></i>
              <span>CSS3 & Responsive Design</span>
              <div className="skill-level">
                <div className="skill-progress" style={{ width: '100%' }}></div>
              </div>
            </div>
            <div className="skill-item">
              <i className="fab fa-js"></i>
              <span>JavaScript & ES6+</span>
              <div className="skill-level">
                <div className="skill-progress" style={{ width: '100%' }}></div>
              </div>
            </div>
            <div className="skill-item">
              <i className="fab fa-python"></i>
              <span>Python Programming</span>
              <div className="skill-level">
                <div className="skill-progress" style={{ width: '100%' }}></div>
              </div>
            </div>
          </div>
        </div>
        <div className="skill-category">
          <h3>Design & Tools</h3>
          <div className="skill-items">
            <div className="skill-item">
              <i className="fab fa-figma"></i>
              <span>Figma & UI Design</span>
              <div className="skill-level">
                <div className="skill-progress" style={{ width: '100%' }}></div>
              </div>
            </div>
            <div className="skill-item">
              <i className="fas fa-palette"></i>
              <span>UI/UX Principles</span>
              <div className="skill-level">
                <div className="skill-progress" style={{ width: '100%' }}></div>
              </div>
            </div>
            <div className="skill-item">
              <i className="fas fa-code-branch"></i>
              <span>Version Control (Git)</span>
              <div className="skill-level">
                <div className="skill-progress" style={{ width: '100%' }}></div>
              </div>
            </div>
            <div className="skill-item">
              <i className="fas fa-tachometer-alt"></i>
              <span>Performance Optimization</span>
              <div className="skill-level">
                <div className="skill-progress" style={{ width: '100%' }}></div>
              </div>
            </div>
          </div>
        </div>
        <div className="skill-category">
          <h3>Professional Skills</h3>
          <div className="skill-items">
            <div className="skill-item">
              <i className="fas fa-users"></i>
              <span>Team Collaboration</span>
              <div className="skill-level">
                <div className="skill-progress" style={{ width: '100%' }}></div>
              </div>
            </div>
            <div className="skill-item">
              <i className="fas fa-lightbulb"></i>
              <span>Problem Solving</span>
              <div className="skill-level">
                <div className="skill-progress" style={{ width: '100%' }}></div>
              </div>
            </div>
            <div className="skill-item">
              <i className="fas fa-comments"></i>
              <span>Client Communication</span>
              <div className="skill-level">
                <div className="skill-progress" style={{ width: '100%' }}></div>
              </div>
            </div>
            <div className="skill-item">
              <i className="fas fa-tasks"></i>
              <span>Project Management</span>
              <div className="skill-level">
                <div className="skill-progress" style={{ width: '100%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default SkillsSection; 
import React from 'react';

function TimelineSection() {
  return (
    <section id="timeline" className="timeline">
      <div className="section-header">
        <h2>My Journey</h2>
        <p className="section-subtitle">A timeline of my professional growth and achievements</p>
      </div>
      <div className="timeline-container">
        <div className="timeline-item">
          <div className="timeline-dot"></div>
          <div className="timeline-content">
            <div className="timeline-date">
              <span className="year">2025</span>
              <span className="month">Q1</span>
            </div>
            <div className="timeline-header">
              <h3>Web Development</h3>
              <span className="timeline-tag">Professional</span>
            </div>
            <p className="timeline-description">Started my journey in web development, focusing on creating responsive and user-friendly websites. This foundation in web technologies continues to be the cornerstone of my development skills.</p>
            <div className="timeline-achievements">
              <div className="achievement">
                <i className="fas fa-check-circle"></i>
                <span>Mastered HTML5 and CSS3 fundamentals</span>
              </div>
              <div className="achievement">
                <i className="fas fa-check-circle"></i>
                <span>Developed responsive website layouts</span>
              </div>
              <div className="achievement">
                <i className="fas fa-check-circle"></i>
                <span>Created interactive user interfaces</span>
              </div>
              <div className="achievement">
                <i className="fas fa-check-circle"></i>
                <span>Implemented modern design principles</span>
              </div>
            </div>
          </div>
        </div>
        <div className="timeline-item">
          <div className="timeline-dot"></div>
          <div className="timeline-content">
            <div className="timeline-date">
              <span className="year">2025</span>
              <span className="month">Q2</span>
            </div>
            <div className="timeline-header">
              <h3>Digital Marketing</h3>
              <span className="timeline-tag">Professional</span>
            </div>
            <p className="timeline-description">Expanded my skills into digital marketing, gaining valuable experience in content creation, social media management, and market analysis. This experience enhanced my understanding of user needs and market trends.</p>
            <div className="timeline-achievements">
              <div className="achievement">
                <i className="fas fa-check-circle"></i>
                <span>Developed and executed digital marketing campaigns</span>
              </div>
              <div className="achievement">
                <i className="fas fa-check-circle"></i>
                <span>Created engaging content for various platforms</span>
              </div>
              <div className="achievement">
                <i className="fas fa-check-circle"></i>
                <span>Analyzed market trends and user behavior</span>
              </div>
              <div className="achievement">
                <i className="fas fa-check-circle"></i>
                <span>Managed social media presence and engagement</span>
              </div>
            </div>
          </div>
        </div>
        <div className="timeline-item">
          <div className="timeline-dot"></div>
          <div className="timeline-content">
            <div className="timeline-date">
              <span className="year">2025</span>
              <span className="month">Present</span>
            </div>
            <div className="timeline-header">
              <h3>Software Development</h3>
              <span className="timeline-tag">Education</span>
            </div>
            <p className="timeline-description">Currently pursuing software development at <a href="https://www.linkedin.com/company/uncommon-org/posts/?feedView=all" target="_blank" className="uncommon-link">Uncommon.org</a>, building upon my web development and digital marketing experience. Learning advanced programming concepts and modern development practices.</p>
            <div className="timeline-achievements">
              <div className="achievement">
                <i className="fas fa-check-circle"></i>
                <span>Learning Python programming language</span>
              </div>
              <div className="achievement">
                <i className="fas fa-check-circle"></i>
                <span>Mastering JavaScript and modern frameworks</span>
              </div>
              <div className="achievement">
                <i className="fas fa-check-circle"></i>
                <span>Developing full-stack applications</span>
              </div>
              <div className="achievement">
                <i className="fas fa-check-circle"></i>
                <span>Contributing to real-world projects</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default TimelineSection; 
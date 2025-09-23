import React from 'react';
import cvFile from '../my cv/Takudzwa Mhanda.pdf';

function AboutSection() {
  return (
    <section id="about" className="about">
      <h2>About Me</h2>
      <div className="about-content">
        <div className="about-text">
          <p>I am passionate about design and software development, currently studying software development at <a href="https://uncommon.org/" target="_blank" className="uncommon-link">Uncommon.org</a>. My journey in tech began with a fascination for creating digital solutions that solve real-world problems.</p>
          
          <p>I specialize in front-end development with a strong focus on user experience and modern design principles. I enjoy building responsive websites and interactive applications that not only look great but also provide seamless user experiences across all devices.</p>
          
          <p>My technical skills span across HTML, CSS, JavaScript, React, and various design tools. I'm constantly learning new technologies and frameworks to stay current with industry trends and best practices.</p>
          
          <p>I am actively building my experience in the field, with a goal to become a professional developer and make a name for myself in software development and design. I'm particularly interested in contributing to innovative projects that make a positive impact on users' lives.</p>
          <div className="about-details">
            <div className="detail">
              <i className="fas fa-graduation-cap"></i>
              <span>Software Development Student at <a href="https://uncommon.org/" target="_blank" className="uncommon-link">Uncommon.org</a></span>
            </div>
            <div className="detail">
              <i className="fas fa-code"></i>
              <span>Front-end Developer & UI/UX Designer</span>
            </div>
            <div className="detail">
              <i className="fas fa-tools"></i>
              <span>HTML, CSS, JavaScript, React</span>
            </div>
            <div className="detail">
              <i className="fas fa-briefcase"></i>
              <span>Building portfolio projects & gaining experience</span>
            </div>
            <div className="detail">
              <i className="fas fa-lightbulb"></i>
              <span>Passionate about innovative digital solutions</span>
            </div>
            <div className="detail">
              <i className="fas fa-map-marker-alt"></i>
              <span>Based in Mbare, Zimbabwe</span>
            </div>
          </div>
        </div>
        <div className="cv-actions">
          <a href={cvFile} target="_blank" rel="noopener noreferrer" className="cta-button primary">
            View CV
            <span className="btn-orbit" aria-hidden="true">
              <i className="fas fa-code oi a1"></i>
              <i className="fas fa-terminal oi a2"></i>
              <i className="fas fa-laptop-code oi a3"></i>
            </span>
          </a>
          <a href={cvFile} download className="cta-button secondary">
            Download CV
            <span className="btn-orbit" aria-hidden="true">
              <i className="fas fa-brain oi b1"></i>
              <i className="fas fa-code oi b2"></i>
              <i className="fas fa-microchip oi b3"></i>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default AboutSection; 
import React from 'react';

function AboutSection() {
  return (
    <section id="about" className="about">
      <h2>About Me</h2>
      <div className="about-content">
        <div className="about-text">
          <p>I love design and software development, and I am also a chess player. I went to Seke 1 High from 2016 to 2019, did motor maintenance in 2020, and am currently studying software development at <a href="https://uncommon.org/" target="_blank" className="uncommon-link">Uncommon.org</a>.</p>
          <p>I am still in school and gaining experience, with a goal to become a professional developer and make a name for myself in the field.</p>
          <div className="about-details">
            <div className="detail">
              <i className="fas fa-graduation-cap"></i>
              <span>Software Development Student at <a href="https://uncommon.org/" target="_blank" className="uncommon-link">Uncommon.org</a></span>
            </div>
            <div className="detail">
              <i className="fas fa-briefcase"></i>
              <span>Currently building experience</span>
            </div>
            <div className="detail">
              <i className="fas fa-map-marker-alt"></i>
              <span>Based in Mbare</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection; 
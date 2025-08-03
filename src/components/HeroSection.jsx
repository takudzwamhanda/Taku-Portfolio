import React, { useState, useEffect } from 'react';

function HeroSection() {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    const img = new Image();
    img.onload = () => setImageLoaded(true);
    img.onerror = () => setImageError(true);
    img.src = '/images/my pic/my pic.jpg';
  }, []);

  return (
    <section id="hero" className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Hi, I'm <span className="highlight">Takudzwa Mhanda</span>
            </h1>
            <p className="subtitle">Web Designer & Software Developer</p>
            <p className="description">
              I create beautiful, responsive websites and develop innovative software solutions with a focus on user experience and modern design principles.
            </p>
            <div className="cta-buttons">
              <a href="#contact" className="cta-button primary">
                Get in Touch
              </a>
              <a href="#projects" className="cta-button secondary">
                View My Work
              </a>
            </div>
            <div className="hero-stats">
              <div className="stat-item">
                <span className="stat-number">1</span>
                <span className="stat-label">Years Experience</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">10+</span>
                <span className="stat-label">Projects Completed</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">100%</span>
                <span className="stat-label">Client Satisfaction</span>
              </div>
            </div>
          </div>
          <div className="hero-image">
            {imageLoaded ? (
              <img 
                src="/images/my pic/my pic.jpg" 
                alt="Takudzwa Mhanda" 
                className="profile-image"
              />
            ) : (
              <div className="profile-image-placeholder">
                <i className="fas fa-user"></i>
                <p>Loading profile picture...</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection; 
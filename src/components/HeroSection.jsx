import React, { useState, useEffect } from 'react';

function HeroSection() {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [typewriterText, setTypewriterText] = useState('');
  const [showScrollIndicator, setShowScrollIndicator] = useState(false);

  const fullText = "Hi, I'm Takudzwa Mhanda";
  const typewriterSpeed = 100;

  useEffect(() => {
    const img = new Image();
    img.onload = () => setImageLoaded(true);
    img.onerror = () => setImageError(true);
    img.src = '/images/my pic/my pic.jpeg';
  }, []);

  // Typewriter effect
  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index < fullText.length) {
        setTypewriterText(fullText.substring(0, index + 1));
        index++;
      } else {
        clearInterval(timer);
        // Show scroll indicator after typewriter completes
        setTimeout(() => setShowScrollIndicator(true), 500);
      }
    }, typewriterSpeed);

    return () => clearInterval(timer);
  }, []);

  // Scroll indicator animation
  useEffect(() => {
    if (showScrollIndicator) {
      const indicator = document.querySelector('.scroll-indicator');
      if (indicator) {
        indicator.style.animation = 'bounce 2s infinite';
      }
    }
  }, [showScrollIndicator]);

  return (
    <section id="hero" className="hero">
      {/* Animated Background Particles */}
      <div className="hero-background">
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
      </div>
      
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              <span className="typewriter-text">
                {typewriterText}
                <span className="cursor">|</span>
              </span>
            </h1>
            <p className="subtitle fade-in-delay">Front-end Developer & UI/UX Designer</p>
            <p className="description fade-in-delay-2">
              I create beautiful, responsive websites and develop innovative software solutions with a focus on user experience and modern design principles.
            </p>
            <div className="cta-buttons fade-in-delay-3">
              <a href="#contact" className="cta-button primary">
                Get in Touch
              </a>
              <a href="#projects" className="cta-button secondary">
                View My Work
              </a>
            </div>
          </div>
          <div className="hero-image">
            {imageLoaded ? (
              <div className="profile-image-container">
                {/* Animated Rings around image */}
                <div className="image-ring image-ring-1"></div>
                <div className="image-ring image-ring-2"></div>
                <div className="image-ring image-ring-3"></div>
                
                {/* Floating Particles around image */}
                <div className="image-particle image-particle-1"></div>
                <div className="image-particle image-particle-2"></div>
                <div className="image-particle image-particle-3"></div>
                <div className="image-particle image-particle-4"></div>
                <div className="image-particle image-particle-5"></div>
                <div className="image-particle image-particle-6"></div>
                
                <img 
                  src="/images/my pic/my pic.jpeg" 
                  alt="Takudzwa Mhanda" 
                  className="profile-image floating"
                />
              </div>
            ) : (
              <div className="profile-image-placeholder">
                <i className="fas fa-user"></i>
                <p>Loading profile picture...</p>
              </div>
            )}
          </div>
        </div>
        
        {/* Scroll Indicator */}
        {showScrollIndicator && (
          <div className="scroll-indicator" onClick={() => document.getElementById('about').scrollIntoView({ behavior: 'smooth' })}>
            <div className="scroll-arrow">
              <i className="fas fa-chevron-down"></i>
            </div>
            <span className="scroll-text">Scroll to explore</span>
          </div>
        )}
      </div>
    </section>
  );
}

export default HeroSection; 
import React, { useState, useEffect, useRef } from 'react';

function SkillsShowcase() {
  const [visibleElements, setVisibleElements] = useState([]);
  const [spiralIndex, setSpiralIndex] = useState(0);
  const showcaseRefs = useRef([]);

  const programmingLanguages = [
    'React.js', 'Node.js', 'JavaScript', 'HTML', 'CSS', 'Firebase', 
    'Supabase', 'Git', 'MongoDB', 'Express.js', 'REST APIs', 'Web Development',
    'Version Control', 'Performance Optimization', 'Responsive Design', 'UI/UX'
  ];

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.dataset.index);
            setVisibleElements(prev => [...prev, index]);
          }
        });
      },
      { threshold: 0.1, rootMargin: '50px' }
    );

    showcaseRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  // Spiral text animation
  useEffect(() => {
    if (visibleElements.includes(0)) {
      const interval = setInterval(() => {
        setSpiralIndex(prev => (prev + 1) % programmingLanguages.length);
      }, 1500);
      return () => clearInterval(interval);
    }
  }, [visibleElements]);

  return (
    <section id="skills-showcase" className="skills-showcase">
      <div className="container">
        <div className="showcase-grid">
          {/* Left Side - Spiral Text Effect */}
          <div 
            ref={el => showcaseRefs.current[0] = el}
            data-index={0}
            className={`showcase-item spiral-container ${visibleElements.includes(0) ? 'visible' : ''}`}
          >
            <h3>Programming Stacks</h3>
            <div className="spiral-text">
              {/* Center Display */}
              <div className="spiral-center">
                <div className="center-content">
                  <span className="current-tech">{programmingLanguages[spiralIndex]}</span>
                  <div className="center-pulse"></div>
                </div>
              </div>
              
              {/* Spiral Words */}
              {programmingLanguages.map((lang, index) => (
                <span
                  key={lang}
                  className={`spiral-word ${index === spiralIndex ? 'active' : ''}`}
                  style={{
                    '--spiral-index': index,
                    '--spiral-total': programmingLanguages.length,
                    '--spiral-delay': `${index * 0.1}s`
                  }}
                >
                  {lang}
                </span>
              ))}
            </div>
          </div>

          {/* Center - Logo Pulse */}
          <div 
            ref={el => showcaseRefs.current[1] = el}
            data-index={1}
            className={`showcase-item logo-pulse-container ${visibleElements.includes(1) ? 'visible' : ''}`}
          >
            <div className="pulse-logo">
              <div className="logo-inner">
                <span className="logo-text">TM</span>
              </div>
              <div className="pulse-ring pulse-ring-1"></div>
              <div className="pulse-ring pulse-ring-2"></div>
              <div className="pulse-ring pulse-ring-3"></div>
            </div>
            <h3>Takudzwa Mhanda</h3>
            <p>Front-end Developer & UI/UX Designer</p>
          </div>

          {/* Right Side - Pure CSS React Logo */}
          <div 
            ref={el => showcaseRefs.current[2] = el}
            data-index={2}
            className={`showcase-item react-logo-container ${visibleElements.includes(2) ? 'visible' : ''}`}
          >
            <h3>Technology Stacks</h3>
            <div className="react-logo">
              <div className="react-orbit">
                <div className="react-ring react-ring-1"></div>
                <div className="react-ring react-ring-2"></div>
                <div className="react-ring react-ring-3"></div>
                <div className="react-center"></div>
              </div>
            </div>
            <div className="tech-stack">
              <span className="tech-item">React.js</span>
              <span className="tech-item">Node.js</span>
              <span className="tech-item">Firebase</span>
              <span className="tech-item">Supabase</span>
              <span className="tech-item">Git</span>
              <span className="tech-item">Performance</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default SkillsShowcase;

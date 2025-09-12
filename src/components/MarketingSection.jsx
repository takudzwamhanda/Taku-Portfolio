import React, { useState, useEffect, useRef } from 'react';

function MarketingSection() {
  const [visibleElements, setVisibleElements] = useState([]);
  const [funnelStep, setFunnelStep] = useState(0);
  const marketingRefs = useRef([]);

  const funnelSteps = [
    { name: 'Awareness', color: '#667eea', percentage: 100 },
    { name: 'Interest', color: '#764ba2', percentage: 75 },
    { name: 'Consideration', color: '#f093fb', percentage: 50 },
    { name: 'Purchase', color: '#f5576c', percentage: 25 },
    { name: 'Retention', color: '#4facfe', percentage: 15 }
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

    marketingRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  // Animate funnel steps
  useEffect(() => {
    if (visibleElements.includes(0)) {
      const interval = setInterval(() => {
        setFunnelStep(prev => (prev + 1) % funnelSteps.length);
      }, 2000);
      return () => clearInterval(interval);
    }
  }, [visibleElements]);

  return (
    <section id="marketing" className="marketing">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Marketing Expertise</h2>
          <p className="section-subtitle">Showcasing digital marketing knowledge and creative strategies</p>
        </div>
        
        <div className="marketing-grid">
          {/* Marketing Funnel */}
          <div 
            ref={el => marketingRefs.current[0] = el}
            data-index={0}
            className={`marketing-card funnel-card ${visibleElements.includes(0) ? 'visible' : ''}`}
          >
            <h3>Marketing Funnel</h3>
            <p>Understanding the customer journey from awareness to retention</p>
            <div className="funnel-container">
              {funnelSteps.map((step, index) => (
                <div 
                  key={index}
                  className={`funnel-step ${index === funnelStep ? 'active' : ''}`}
                  style={{ 
                    '--step-color': step.color,
                    '--step-width': `${step.percentage}%`,
                    '--step-delay': `${index * 0.2}s`
                  }}
                >
                  <div className="step-content">
                    <span className="step-name">{step.name}</span>
                    <span className="step-percentage">{step.percentage}%</span>
                  </div>
                  <div className="step-bar">
                    <div className="step-fill"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default MarketingSection;

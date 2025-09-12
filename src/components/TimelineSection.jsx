import React, { useState, useEffect, useRef } from 'react';

function TimelineSection() {
  const [visibleItems, setVisibleItems] = useState([]);
  const timelineRefs = useRef([]);

  const timelineData = [
    {
      id: 0,
      year: "2025",
      month: "Q1",
      title: "Web Development",
      tag: "Professional",
      description: "Started my journey in web development, focusing on creating responsive and user-friendly websites. This foundation in web technologies continues to be the cornerstone of my development skills.",
      achievements: [
        "Mastered HTML5 and CSS3 fundamentals",
        "Developed responsive website layouts",
        "Created interactive user interfaces",
        "Implemented modern design principles"
      ]
    },
    {
      id: 1,
      year: "2025",
      month: "Q2",
      title: "Digital Marketing",
      tag: "Professional",
      description: "Expanded my skills into digital marketing, gaining valuable experience in content creation, social media management, and market analysis. This experience enhanced my understanding of user needs and market trends.",
      achievements: [
        "Developed and executed digital marketing campaigns",
        "Created engaging content for various platforms",
        "Analyzed market trends and user behavior",
        "Managed social media presence and engagement"
      ]
    },
    {
      id: 2,
      year: "2025",
      month: "Present",
      title: "Software Development",
      tag: "Education",
      description: "Currently pursuing software development at Uncommon.org, building upon my web development and digital marketing experience. Learning advanced programming concepts and modern development practices.",
      achievements: [
        "Mastering JavaScript and modern frameworks",
        "Developing full-stack applications",
        "Contributing to real-world projects"
      ]
    }
  ];

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.dataset.index);
            setVisibleItems(prev => [...prev, index]);
          }
        });
      },
      { threshold: 0.3, rootMargin: '50px' }
    );

    timelineRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section id="timeline" className="timeline">
      <div className="section-header">
        <h2 className="section-title">My Journey</h2>
        <p className="section-subtitle">A timeline of my professional growth and achievements</p>
      </div>
      <div className="timeline-container">
        {timelineData.map((item, index) => (
          <div 
            key={item.id}
            ref={el => timelineRefs.current[index] = el}
            data-index={index}
            className={`timeline-item ${visibleItems.includes(index) ? 'visible' : ''}`}
          >
            <div className="timeline-dot">
              <div className="dot-pulse"></div>
            </div>
          <div className="timeline-content">
            <div className="timeline-date">
                <span className="year">{item.year}</span>
                <span className="month">{item.month}</span>
            </div>
            <div className="timeline-header">
                <h3>{item.title}</h3>
                <span className="timeline-tag">{item.tag}</span>
              </div>
              <p className="timeline-description">{item.description}</p>
              <div className="timeline-achievements">
                {item.achievements.map((achievement, achievementIndex) => (
                  <div key={achievementIndex} className="achievement">
                <i className="fas fa-check-circle"></i>
                    <span>{achievement}</span>
              </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default TimelineSection; 
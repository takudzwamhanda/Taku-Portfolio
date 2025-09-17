import React, { useState, useEffect } from 'react';

function Breadcrumbs() {
  const [currentSection, setCurrentSection] = useState('Home');
  const [isVisible, setIsVisible] = useState(false);

  const sections = [
    { id: 'hero', name: 'Home', href: '#hero' },
    { id: 'about', name: 'About', href: '#about' },
    { id: 'skills-showcase', name: 'Skills', href: '#skills-showcase' },
    { id: 'projects', name: 'Projects', href: '#projects' },
    { id: 'timeline', name: 'Journey', href: '#timeline' },
    { id: 'certificates', name: 'Certificates', href: '#certificates' },
    { id: 'marketing', name: 'Marketing', href: '#marketing' },
    { id: 'contact', name: 'Contact', href: '#contact' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100;
      
      // Show breadcrumbs after scrolling past hero section
      if (scrollPosition > 200) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }

      // Find current section
      for (let i = sections.length - 1; i >= 0; i--) {
        const element = document.getElementById(sections[i].id);
        if (element && element.offsetTop <= scrollPosition) {
          setCurrentSection(sections[i].name);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (!isVisible) return null;

  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb navigation">
      <div className="breadcrumb-container">
        <button 
          className="breadcrumb-item home"
          onClick={() => scrollToSection('#hero')}
          aria-label="Go to Home"
        >
          <i className="fas fa-home"></i>
          <span>Home</span>
        </button>
        
        <span className="breadcrumb-separator">
          <i className="fas fa-chevron-right"></i>
        </span>
        
        <span className="breadcrumb-current">
          {currentSection}
        </span>
      </div>
    </nav>
  );
}

export default Breadcrumbs;

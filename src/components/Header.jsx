import React, { useState, useEffect } from 'react';
import ThemeToggle from './ThemeToggle';

function Header({ darkMode, setDarkMode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  // Keyboard navigation support
  useEffect(() => {
    const handleKeyDown = (event) => {
      // Close mobile menu with Escape key
      if (event.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
      
      // Navigate with number keys (1-9)
      const numberKeys = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];
      if (numberKeys.includes(event.key) && !event.ctrlKey && !event.altKey) {
        const sections = [
          '#hero', '#about', '#skills-showcase', '#projects', 
          '#timeline', '#certificates', '#marketing', '#contact'
        ];
        const index = parseInt(event.key) - 1;
        if (sections[index]) {
          const element = document.querySelector(sections[index]);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            setMobileMenuOpen(false);
          }
        }
      }
      
      // Toggle theme with 't' key
      if (event.key === 't' && !event.ctrlKey && !event.altKey) {
        setDarkMode(!darkMode);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen, darkMode, setDarkMode]);

  return (
    <header className="header">
      <nav className="nav">
        <div className="nav-left">
          <a href="#hero" className="logo">
            <div className="logo-container">
              <div className="logo-circle">
                <span className="logo-text">TM</span>
              </div>
            </div>
          </a>
        </div>
        <div className="nav-right">
          <ul className={`nav-links ${mobileMenuOpen ? 'mobile-open' : ''}`}>
            <li><a href="#hero" onClick={closeMobileMenu}>Home</a></li>
            <li><a href="#about" onClick={closeMobileMenu}>About</a></li>
            <li><a href="#skills-showcase" onClick={closeMobileMenu}>Skills</a></li>
            <li><a href="#projects" onClick={closeMobileMenu}>Projects</a></li>
            <li><a href="#timeline" onClick={closeMobileMenu}>Journey</a></li>
            <li><a href="#certificates" onClick={closeMobileMenu}>Certificates</a></li>
            <li><a href="#marketing" onClick={closeMobileMenu}>Marketing</a></li>
            <li><a href="#contact" onClick={closeMobileMenu}>Contact</a></li>
          </ul>
          <ThemeToggle darkMode={darkMode} setDarkMode={setDarkMode} />
          <button className="mobile-menu-toggle" onClick={toggleMobileMenu}>
            <span className={`hamburger ${mobileMenuOpen ? 'open' : ''}`}></span>
          </button>
        </div>
      </nav>
    </header>
  );
}

export default Header; 
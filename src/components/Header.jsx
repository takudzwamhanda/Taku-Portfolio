import React from 'react';
import ThemeToggle from './ThemeToggle';

function Header({ darkMode, setDarkMode }) {
  return (
    <header className="header">
      <nav className="nav">
        <div className="nav-left">
          <a href="#hero" className="logo">Takudzwa Mhanda</a>
        </div>
        <div className="nav-right">
          <ul className="nav-links">
            <li><a href="#hero">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
          <ThemeToggle darkMode={darkMode} setDarkMode={setDarkMode} />
        </div>
      </nav>
    </header>
  );
}

export default Header; 
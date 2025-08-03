import React from 'react';

function ThemeToggle({ darkMode, setDarkMode }) {
  return (
    <button
      id="theme-toggle"
      className="theme-toggle"
      aria-label="Toggle dark mode"
      onClick={() => setDarkMode(!darkMode)}
    >
      {darkMode ? (
        <i className="fas fa-sun" title="Switch to Light Mode"></i>
      ) : (
        <i className="fas fa-moon" title="Switch to Dark Mode"></i>
      )}
    </button>
  );
}

export default ThemeToggle; 
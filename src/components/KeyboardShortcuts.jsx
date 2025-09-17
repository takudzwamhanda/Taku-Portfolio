import React, { useState, useEffect } from 'react';

function KeyboardShortcuts() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event) => {
      // Show shortcuts with '?' key
      if (event.key === '?' && !event.ctrlKey && !event.altKey) {
        setIsVisible(!isVisible);
      }
      
      // Hide shortcuts with Escape key
      if (event.key === 'Escape' && isVisible) {
        setIsVisible(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div className="keyboard-shortcuts visible">
      <h4>Keyboard Shortcuts</h4>
      <ul>
        <li>
          <span>Navigate sections</span>
          <kbd>1-9</kbd>
        </li>
        <li>
          <span>Toggle theme</span>
          <kbd>T</kbd>
        </li>
        <li>
          <span>Show shortcuts</span>
          <kbd>?</kbd>
        </li>
        <li>
          <span>Close menu/help</span>
          <kbd>Esc</kbd>
        </li>
      </ul>
    </div>
  );
}

export default KeyboardShortcuts;

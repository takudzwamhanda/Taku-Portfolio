import React, { useState, useEffect } from 'react';

function LoadingAnimation({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setShowContent(true);
            setTimeout(() => {
              onComplete();
            }, 1000);
          }, 500);
          return 100;
        }
        return prev + 2;
      });
    }, 50);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div className="loading-screen">
      <div className="loading-content">
        <div className="logo-container">
          <div className="logo-circle">
            <span className="logo-text">TM</span>
          </div>
          <div className="logo-pulse"></div>
        </div>
        
        <div className="loading-text">
          <h2>Takudzwa Mhanda</h2>
          <p>Web Designer & Software Developer</p>
        </div>

        <div className="progress-container">
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <span className="progress-text">{progress}%</span>
        </div>

        {showContent && (
          <div className="welcome-message">
            <p>Welcome to my portfolio!</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default LoadingAnimation;

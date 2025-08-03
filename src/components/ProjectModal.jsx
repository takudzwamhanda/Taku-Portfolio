import React from 'react';

function ProjectModal({ isOpen, imageSrc, onClose }) {
  if (!isOpen) return null;
  
  return (
    <div 
      className="project-modal" 
      onClick={(e) => {
        if (e.target.className === 'project-modal') onClose();
      }}
    >
      <span className="close-modal" onClick={onClose}>&times;</span>
      <img 
        className="modal-content" 
        src={imageSrc} 
        alt="Project Screenshot" 
      />
    </div>
  );
}

export default ProjectModal; 